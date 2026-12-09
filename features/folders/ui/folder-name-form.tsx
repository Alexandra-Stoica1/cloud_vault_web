"use client"

import { useActionState, useEffect } from "react"

import type { DialogFormProps } from "@/components/form-dialog"
import { FormAlert } from "@/components/form/form-alert"
import { SubmitButton } from "@/components/form/submit-button"
import { TextField } from "@/components/form/text-field"

import type { FolderFormState } from "../actions"

type FolderNameFormProps = DialogFormProps & {
  /** createFolderAction or renameFolderAction, bound to the bucket or the folder. */
  action: (
    state: FolderFormState,
    formData: FormData
  ) => Promise<FolderFormState>
  /** The current name when renaming. */
  defaultName?: string
  submitLabel: string
}

const initialState: FolderFormState = {}

/** The name form shared by the create and rename dialogs. */
export function FolderNameForm({
  action,
  defaultName = "",
  submitLabel,
  onSuccess,
  secondaryAction,
}: FolderNameFormProps) {
  const [state, formAction] = useActionState(action, initialState)

  useEffect(() => {
    if (state.success) onSuccess()
  }, [state, onSuccess])

  return (
    <form action={formAction} noValidate className="space-y-5">
      <TextField
        name="name"
        label="Name"
        required
        autoFocus
        maxLength={255}
        defaultValue={state.values?.name ?? defaultName}
        error={state.fieldErrors?.name}
      />
      <FormAlert message={state.message} />
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {secondaryAction}
        <SubmitButton>{submitLabel}</SubmitButton>
      </div>
    </form>
  )
}
