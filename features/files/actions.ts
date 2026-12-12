"use server"

import { revalidatePath } from "next/cache"

import {
    apiErrorState,
    fieldErrorsFrom,
    readFormValues,
    type FormState,
} from "@/lib/forms"
import { routes } from "@/lib/routes"

import {
    fileNameSchema,
    moveFileSchema,
    startUploadSchema,
    type FileField,
} from "./schemas"
import { filesApi, type StartUploadInput } from "./server/files-api"
import type { DownloadLink, FileItem, PresignedUpload } from "./types"

export type FileFormState = FormState<FileField>

/** The presigned POST, or the message to show next to the file. */
export type StartUploadResult = { upload?: PresignedUpload; message?: string }

const NAME_FIELDS = ["filename"] as const
const MOVE_FIELDS = ["folderId"] as const

/**
 * Step 1 of an upload. The API checks the name, the plan's maximum file size and the
 * storage quota before anything is sent, e.g. 400 "The file is larger than ...".
 */
export async function startUploadAction(
  bucketId: string,
  values: StartUploadInput
): Promise<StartUploadResult> {
  const parsed = startUploadSchema.safeParse(values)
  if (!parsed.success) return { message: parsed.error.issues[0].message }
  try {
    return { upload: await filesApi.startUpload(bucketId, parsed.data) }
  } catch (error) {
    return apiErrorState(error)
  }
}

/** Last step, after the browser sent the file: it becomes ready and counts toward the quota. */
export async function confirmUploadAction(
  bucketId: string,
  fileId: string
): Promise<FormState<never>> {
  try {
    await filesApi.confirmUpload(fileId)
  } catch (error) {
    // e.g. 400 executable files are refused, the size does not match
    return apiErrorState(error)
  }
  // The bucket size in the page header changes.
  revalidatePath(routes.bucket(bucketId))
  return {}
}

/** Cancels an upload that failed before it was confirmed, so it frees its space at once. */
export async function cancelUploadAction(fileId: string): Promise<void> {
  try {
    await filesApi.remove(fileId)
  } catch {
    // It expires after a day anyway.
  }
}

/** A short-lived link to show the file in the page (inline) or to download it. */
export async function getDownloadLinkAction(
  fileId: string,
  inline: boolean
): Promise<{ link?: DownloadLink; message?: string }> {
  try {
    return { link: await filesApi.downloadLink(fileId, inline) }
  } catch (error) {
    return apiErrorState(error)
  }
}

/** Renames the file in place: PUT also needs the folder, so the current one is sent. */
export async function renameFileAction(
  file: Pick<FileItem, "id" | "bucketId" | "folderId">,
  _previous: FileFormState,
  formData: FormData
): Promise<FileFormState> {
  const values = readFormValues(formData, NAME_FIELDS)
  const parsed = fileNameSchema.safeParse(values)
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error), values }
  }

  try {
    await filesApi.update(file.id, {
      filename: parsed.data.filename,
      folderId: file.folderId,
    })
  } catch (error) {
    // e.g. 409 the name is taken, 403 not the bucket owner or the uploader
    return apiErrorState(error, values)
  }
  return { success: true }
}

/** Moves the file to another folder ("" = the bucket root) and keeps its name. */
export async function moveFileAction(
  file: Pick<FileItem, "id" | "bucketId" | "filename">,
  _previous: FileFormState,
  formData: FormData
): Promise<FileFormState> {
  const values = readFormValues(formData, MOVE_FIELDS)
  const parsed = moveFileSchema.safeParse(values)
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error), values }
  }

  try {
    await filesApi.update(file.id, {
      filename: file.filename,
      folderId: parsed.data.folderId,
    })
  } catch (error) {
    // e.g. 409 a file with this name is already in the destination
    return apiErrorState(error, values)
  }
  return { success: true }
}

/** Deletes the file and its content. */
export async function deleteFileAction(
  file: Pick<FileItem, "id" | "bucketId">
): Promise<FormState<never>> {
  try {
    await filesApi.remove(file.id)
  } catch (error) {
    return apiErrorState(error)
  }
  // The bucket size in the page header changes.
  revalidatePath(routes.bucket(file.bucketId))
  return {}
}
