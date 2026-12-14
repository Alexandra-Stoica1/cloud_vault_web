import "server-only"

import { apiRequestAsUser } from "@/features/auth/server/authorized-request"

import type { DownloadLink, FileItem, PresignedUpload } from "../types"

// Response bodies of the FastAPI file endpoints.
type FileDto = {
  id: string
  bucket_id: string
  folder_id: string | null
  uploader_id: string | null
  filename: string
  size_bytes: number
  mime_type: string | null
  is_duplicate: boolean
  status: string
  created_at: string
}

type FileUploadDto = {
  file: FileDto
  upload: { url: string; fields: Record<string, string>; expires_at: string }
}

type DownloadDto = { url: string; expires_at: string; inline: boolean }

function toFileItem(dto: FileDto): FileItem {
  return {
    id: dto.id,
    bucketId: dto.bucket_id,
    folderId: dto.folder_id,
    uploaderId: dto.uploader_id,
    filename: dto.filename,
    sizeBytes: dto.size_bytes,
    mimeType: dto.mime_type,
    isDuplicate: dto.is_duplicate,
    createdAt: dto.created_at,
  }
}

const bucketFilesPath = (bucketId: string) =>
  `/api/buckets/${encodeURIComponent(bucketId)}/files`

const fileApiPath = (fileId: string) =>
  `/api/files/${encodeURIComponent(fileId)}`

export type StartUploadInput = {
  filename: string
  sizeBytes: number
  /** File.type from the browser; null when it does not know the type. */
  contentType: string | null
  /** null = the bucket root. */
  folderId: string | null
}

/** Typed wrappers around the file endpoints, called as the signed-in user. */
export const filesApi = {
  /** The ready files directly in one folder (null = the bucket root), sorted by name. */
  async list(bucketId: string, folderId: string | null): Promise<FileItem[]> {
    const query = folderId ? `?folder_id=${encodeURIComponent(folderId)}` : ""
    const dtos = await apiRequestAsUser<FileDto[]>(
      bucketFilesPath(bucketId) + query
    )
    return dtos.map(toFileItem)
  },

  /** Step 1 of an upload: the file is saved as pending and a presigned POST is returned. */
  async startUpload(
    bucketId: string,
    values: StartUploadInput
  ): Promise<PresignedUpload> {
    const dto = await apiRequestAsUser<FileUploadDto>(
      `${bucketFilesPath(bucketId)}/uploads`,
      {
        method: "POST",
        body: {
          filename: values.filename,
          size_bytes: values.sizeBytes,
          content_type: values.contentType,
          folder_id: values.folderId,
        },
      }
    )
    return {
      fileId: dto.file.id,
      url: dto.upload.url,
      fields: dto.upload.fields,
    }
  },

  /** Last step, after the browser sent the file to the object storage. */
  async confirmUpload(fileId: string): Promise<FileItem> {
    const dto = await apiRequestAsUser<FileDto>(
      `${fileApiPath(fileId)}/confirm`,
      { method: "POST" }
    )
    return toFileItem(dto)
  },

  /** A short-lived link; with inline, images, PDFs, video and audio open in the browser. */
  async downloadLink(fileId: string, inline: boolean): Promise<DownloadLink> {
    const dto = await apiRequestAsUser<DownloadDto>(
      `${fileApiPath(fileId)}/download${inline ? "?inline=true" : ""}`
    )
    return { url: dto.url, inline: dto.inline }
  },

  /** Renames and/or moves the file: PUT replaces both the name and the folder. */
  async update(
    fileId: string,
    values: { filename: string; folderId: string | null }
  ): Promise<FileItem> {
    const dto = await apiRequestAsUser<FileDto>(fileApiPath(fileId), {
      method: "PUT",
      body: { filename: values.filename, folder_id: values.folderId },
    })
    return toFileItem(dto)
  },

  /** Deletes the file and its content, or cancels an upload that was not confirmed. */
  async remove(fileId: string): Promise<void> {
    await apiRequestAsUser<void>(fileApiPath(fileId), { method: "DELETE" })
  },
}
