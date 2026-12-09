import "server-only"

import { apiRequestAsUser } from "@/features/auth/server/authorized-request"

import type { Folder, FolderInput } from "../types"

// Response body of the FastAPI folder endpoints.
type FolderDto = {
  id: string
  bucket_id: string
  parent_id: string | null
  name: string
  created_by: string | null
  created_at: string
}

function toFolder(dto: FolderDto): Folder {
  return {
    id: dto.id,
    bucketId: dto.bucket_id,
    parentId: dto.parent_id,
    name: dto.name,
    createdBy: dto.created_by,
    createdAt: dto.created_at,
  }
}

const toBody = ({ name, parentId }: FolderInput) => ({
  name,
  parent_id: parentId,
})

const bucketFoldersPath = (bucketId: string) =>
  `/api/buckets/${encodeURIComponent(bucketId)}/folders`

const folderApiPath = (folderId: string) =>
  `/api/folders/${encodeURIComponent(folderId)}`

/** Typed wrappers around the folder endpoints, called as the signed-in user. */
export const foldersApi = {
  /** Every folder of the bucket as a flat list sorted by name. */
  async list(bucketId: string): Promise<Folder[]> {
    const dtos = await apiRequestAsUser<FolderDto[]>(
      bucketFoldersPath(bucketId)
    )
    return dtos.map(toFolder)
  },

  async create(bucketId: string, values: FolderInput): Promise<Folder> {
    const dto = await apiRequestAsUser<FolderDto>(bucketFoldersPath(bucketId), {
      method: "POST",
      body: toBody(values),
    })
    return toFolder(dto)
  },

  /** Renames and/or moves the folder: PUT replaces both the name and the parent. */
  async update(folderId: string, values: FolderInput): Promise<Folder> {
    const dto = await apiRequestAsUser<FolderDto>(folderApiPath(folderId), {
      method: "PUT",
      body: toBody(values),
    })
    return toFolder(dto)
  },

  /** Also deletes its subfolders. */
  async remove(folderId: string): Promise<void> {
    await apiRequestAsUser<void>(folderApiPath(folderId), { method: "DELETE" })
  },
}
