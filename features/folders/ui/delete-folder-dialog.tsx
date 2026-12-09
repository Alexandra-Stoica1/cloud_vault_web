"use client"

import { useRouter } from "next/navigation"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { routes } from "@/lib/routes"

import { deleteFolderAction } from "../actions"
import type { Folder } from "../types"

type DeleteFolderDialogProps = {
  folder: Folder
  /** The folder is open or contains the open folder: after the delete, open its parent. */
  isInOpenPath: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Confirms the delete; the folder's subfolders are deleted with it. */
export function DeleteFolderDialog({
  folder,
  isInOpenPath,
  open,
  onOpenChange,
}: DeleteFolderDialogProps) {
  const router = useRouter()

  const confirm = async () => {
    const result = await deleteFolderAction(folder)
    if (!result.message && isInOpenPath) {
      router.replace(routes.bucket(folder.bucketId, folder.parentId))
    }
    return result
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Delete this folder?"
      description={`"${folder.name}" and all of its subfolders will be permanently removed.`}
      confirmLabel="Delete folder"
      onConfirm={confirm}
    />
  )
}
