"use client"

import { useActionState, useEffect } from "react"

import { FormDialog, type DialogFormProps } from "@/components/form-dialog"
import { FormAlert } from "@/components/form/form-alert"
import { SubmitButton } from "@/components/form/submit-button"
import { TextField } from "@/components/form/text-field"

import { renameFileAction, type FileFormState } from "../actions"
import type { FileItem } from "../types"
import { invalidateFiles } from "./files-store"

type RenameFileDialogProps = {
  file: FileItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

const initialState: FileFormState = {}

function RenameFileForm({
  file,
  onSuccess,
  secondaryAction,
}: DialogFormProps & { file: FileItem }) {
  const [state, formAction] = useActionState(
    renameFileAction.bind(null, file),
    initialState
  )

  useEffect(() => {
    if (!state.success) return
    invalidateFiles(file.bucketId)
    onSuccess()
  }, [state, file.bucketId, onSuccess])

  return (
    <form action={formAction} noValidate className="space-y-5">
      <TextField
        name="filename"
        label="Name"
        required
        autoFocus
        maxLength={255}
        defaultValue={state.values?.filename ?? file.filename}
        error={state.fieldErrors?.filename}
      />
      <FormAlert message={state.message} />
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {secondaryAction}
        <SubmitButton>Save name</SubmitButton>
      </div>
    </form>
  )
}

export function RenameFileDialog({
  file,
  open,
  onOpenChange,
}: RenameFileDialogProps) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Rename file"
      description="The file's type and content do not change."
    >
      {(form) => <RenameFileForm file={file} {...form} />}
    </FormDialog>
  )
}
