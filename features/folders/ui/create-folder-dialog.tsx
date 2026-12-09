"use client"

import { FormDialog } from "@/components/form-dialog"

import { createFolderAction } from "../actions"
import type { Folder } from "../types"
import { FolderNameForm } from "./folder-name-form"

type CreateFolderDialogProps = {
  bucketId: string
  /** The folder to create in; null = the bucket root. */
  parent: Pick<Folder, "id" | "name"> | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateFolderDialog({
  bucketId,
  parent,
  open,
  onOpenChange,
}: CreateFolderDialogProps) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Create a folder"
      description={
        parent
          ? `Add a folder inside "${parent.name}".`
          : "Add a folder at the bucket root."
      }
    >
      {(form) => (
        <FolderNameForm
          action={createFolderAction.bind(null, bucketId, parent?.id ?? null)}
          submitLabel="Create folder"
          {...form}
        />
      )}
    </FormDialog>
  )
}
