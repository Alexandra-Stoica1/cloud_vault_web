"use client"

import { FormDialog } from "@/components/form-dialog"

import { renameFolderAction } from "../actions"
import type { Folder } from "../types"
import { FolderNameForm } from "./folder-name-form"

type RenameFolderDialogProps = {
  folder: Folder
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RenameFolderDialog({
  folder,
  open,
  onOpenChange,
}: RenameFolderDialogProps) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Rename folder"
      description="Choose a clear name for this folder."
    >
      {(form) => (
        <FolderNameForm
          action={renameFolderAction.bind(null, folder)}
          defaultName={folder.name}
          submitLabel="Save name"
          {...form}
        />
      )}
    </FormDialog>
  )
}
