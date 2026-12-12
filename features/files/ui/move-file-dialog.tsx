"use client"

import { useActionState, useEffect } from "react"

import { FormDialog, type DialogFormProps } from "@/components/form-dialog"
import { FormAlert } from "@/components/form/form-alert"
import { SelectField, type SelectOption } from "@/components/form/select-field"
import { SubmitButton } from "@/components/form/submit-button"
import { folderPath } from "@/features/folders/tree"
import type { Folder } from "@/features/folders/types"

import { moveFileAction, type FileFormState } from "../actions"
import type { FileItem } from "../types"
import { invalidateFiles } from "./files-store"

type MoveFileDialogProps = {
  file: FileItem
  /** Every folder of the bucket, to list the destinations. */
  folders: Folder[]
  open: boolean
  onOpenChange: (open: boolean) => void
}

const ROOT_OPTION: SelectOption = { value: "", label: "Bucket root" }
const initialState: FileFormState = {}

/** The bucket root and every folder with its full path, e.g. "Projects / 2026". */
function destinations(folders: Folder[]): SelectOption[] {
  const options = folders
    .map((folder) => ({
      value: folder.id,
      label: folderPath(folders, folder.id)
        .map(({ name }) => name)
        .join(" / "),
    }))
    .sort((a, b) => a.label.localeCompare(b.label))
  return [ROOT_OPTION, ...options]
}

function MoveFileForm({
  file,
  folders,
  onSuccess,
  secondaryAction,
}: DialogFormProps & { file: FileItem; folders: Folder[] }) {
  const [state, formAction] = useActionState(
    moveFileAction.bind(null, file),
    initialState
  )

  useEffect(() => {
    if (!state.success) return
    invalidateFiles(file.bucketId)
    onSuccess()
  }, [state, file.bucketId, onSuccess])

  return (
    <form action={formAction} noValidate className="space-y-5">
      <SelectField
        name="folderId"
        label="Destination"
        options={destinations(folders)}
        defaultValue={state.values?.folderId ?? file.folderId ?? ""}
        error={state.fieldErrors?.folderId}
      />
      <FormAlert message={state.message} />
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {secondaryAction}
        <SubmitButton>Move file</SubmitButton>
      </div>
    </form>
  )
}

export function MoveFileDialog({
  file,
  folders,
  open,
  onOpenChange,
}: MoveFileDialogProps) {
  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Move file"
      description={`Choose where to move "${file.filename}" in this bucket.`}
    >
      {(form) => <MoveFileForm file={file} folders={folders} {...form} />}
    </FormDialog>
  )
}
