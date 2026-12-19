"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"

import { DeleteAccountDialog } from "./delete-account-dialog"

type DeleteAccountSettingProps = {
  username: string
}

/** The account row: deletes the account after a confirmation, then signs out. */
export function DeleteAccountSetting({ username }: DeleteAccountSettingProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div>
          <p className="text-sm font-medium">Delete account</p>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            Your buckets and their files are removed for good, and you leave the
            buckets shared with you. You are signed out right away.
          </p>
        </div>
        <Button
          variant="destructive"
          className="shrink-0 self-start"
          onClick={() => setOpen(true)}
        >
          Delete account
        </Button>
      </div>
      <DeleteAccountDialog
        username={username}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  )
}
