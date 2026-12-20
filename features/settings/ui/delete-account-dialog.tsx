"use client"

import { ConfirmDialog } from "@/components/confirm-dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { routes } from "@/lib/routes"
import { useState } from "react"

import { deleteAccountAction } from "../actions"

type DeleteAccountDialogProps = {
  username: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * The API does not ask for the password, so the user types their username to confirm.
 * On success they are signed out and land on the login page.
 */
export function DeleteAccountDialog({
  username,
  open,
  onOpenChange,
}: DeleteAccountDialogProps) {
  const [typed, setTyped] = useState("")

  const changeOpen = (next: boolean) => {
    if (!next) setTyped("")
    onOpenChange(next)
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={changeOpen}
      title="Delete your account?"
      description="Your buckets and all of their folders and files will be permanently removed, also the shared ones. You will leave the buckets shared with you. This cannot be undone."
      confirmLabel="Delete account"
      confirmDisabled={typed !== username}
      onConfirm={async () => {
        const result = await deleteAccountAction()
        // A full page load, not a client navigation: nothing of the deleted account
        // stays in the browser's memory.
        if (result.success) window.location.replace(routes.login)
        return result
      }}
    >
      <Field>
        <FieldLabel htmlFor="delete-account-username">
          Type {username} to confirm
        </FieldLabel>
        <Input
          id="delete-account-username"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
      </Field>
    </ConfirmDialog>
  )
}
