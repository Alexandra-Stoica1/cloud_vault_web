"use client"

import { useActionState, useEffect } from "react"

import type { DialogFormProps } from "@/components/form-dialog"
import { FormAlert } from "@/components/form/form-alert"
import { SelectField, type SelectOption } from "@/components/form/select-field"
import { SubmitButton } from "@/components/form/submit-button"

import { moveFolderAction, type FolderFormState } from "../actions"
import { moveTargets } from "../tree"
import type { Folder } from "../types"

type MoveFolderFormProps = DialogFormProps & {
  folder: Folder
  /** Every folder of the bucket, to list the destinations. */
  folders: Folder[]
}

const ROOT_OPTION: SelectOption = { value: "", label: "Bucket root" }
const initialState: FolderFormState = {}

/** Picks the new parent; the folder itself and its subfolders are not offered. */
export function MoveFolderForm({
  folder,
  folders,
  onSuccess,
  secondaryAction,
}: MoveFolderFormProps) {
  const [state, formAction] = useActionState(
    moveFolderAction.bind(null, folder),
    initialState
  )
  const options = [
    ROOT_OPTION,
    ...moveTargets(folders, folder).map(({ id, label }) => ({
      value: id,
      label,
    })),
  ]

  useEffect(() => {
    if (state.success) onSuccess()
  }, [state, onSuccess])

  return (
    <form action={formAction} noValidate className="space-y-5">
      <SelectField
        name="parentId"
        label="Destination"
        options={options}
        defaultValue={state.values?.parentId ?? folder.parentId ?? ""}
        error={state.fieldErrors?.parentId}
      />
      <FormAlert message={state.message} />
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {secondaryAction}
        <SubmitButton>Move folder</SubmitButton>
      </div>
    </form>
  )
}
