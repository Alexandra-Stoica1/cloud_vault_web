"use server"

import { revalidatePath } from "next/cache"

import {
  apiErrorState,
  fieldErrorsFrom,
  readFormValues,
  type FormState,
} from "@/lib/forms"
import { routes } from "@/lib/routes"

import { folderNameSchema, moveFolderSchema, type FolderField } from "./schemas"
import { foldersApi } from "./server/folders-api"
import type { Folder } from "./types"

export type FolderFormState = FormState<FolderField>

const NAME_FIELDS = ["name"] as const
const MOVE_FIELDS = ["parentId"] as const

/**
 * Creates a folder at the bucket root (parentId null) or inside another folder.
 * Bound in the dialog: createFolderAction.bind(null, bucketId, parentId).
 */
export async function createFolderAction(
  bucketId: string,
  parentId: string | null,
  _previous: FolderFormState,
  formData: FormData
): Promise<FolderFormState> {
  const values = readFormValues(formData, NAME_FIELDS)
  const parsed = folderNameSchema.safeParse(values)
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error), values }
  }

  try {
    await foldersApi.create(bucketId, { name: parsed.data.name, parentId })
  } catch (error) {
    // e.g. 409 the name is taken on this level, 404 the parent was deleted
    return apiErrorState(error, values)
  }
  revalidatePath(routes.bucket(bucketId))
  return { success: true }
}

/** Renames the folder in place: PUT also needs the parent, so the current one is sent. */
export async function renameFolderAction(
  folder: Pick<Folder, "id" | "bucketId" | "parentId">,
  _previous: FolderFormState,
  formData: FormData
): Promise<FolderFormState> {
  const values = readFormValues(formData, NAME_FIELDS)
  const parsed = folderNameSchema.safeParse(values)
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error), values }
  }

  try {
    await foldersApi.update(folder.id, {
      name: parsed.data.name,
      parentId: folder.parentId,
    })
  } catch (error) {
    // e.g. 409 the name is taken, 403 not the bucket owner or the folder creator
    return apiErrorState(error, values)
  }
  revalidatePath(routes.bucket(folder.bucketId))
  return { success: true }
}

/** Moves the folder under another parent ("" = the bucket root) and keeps its name. */
export async function moveFolderAction(
  folder: Pick<Folder, "id" | "bucketId" | "name">,
  _previous: FolderFormState,
  formData: FormData
): Promise<FolderFormState> {
  const values = readFormValues(formData, MOVE_FIELDS)
  const parsed = moveFolderSchema.safeParse(values)
  if (!parsed.success) {
    return { fieldErrors: fieldErrorsFrom(parsed.error), values }
  }

  try {
    await foldersApi.update(folder.id, {
      name: folder.name,
      parentId: parsed.data.parentId,
    })
  } catch (error) {
    // e.g. 400 a move into its own subfolders, 409 the name is taken in the destination
    return apiErrorState(error, values)
  }
  revalidatePath(routes.bucket(folder.bucketId))
  return { success: true }
}

/** Deletes the folder with its subfolders. */
export async function deleteFolderAction(
  folder: Pick<Folder, "id" | "bucketId">
): Promise<FormState<never>> {
  try {
    await foldersApi.remove(folder.id)
  } catch (error) {
    return apiErrorState(error)
  }
  revalidatePath(routes.bucket(folder.bucketId))
  return {}
}
