"use client"

import { useOptimistic, useState, useTransition } from "react"

import { FormAlert } from "@/components/form/form-alert"
import { Switch } from "@/components/ui/switch"

import { setDedupAction } from "../actions"

type DedupSettingProps = {
  enabled: boolean
}

/**
 * The deduplication switch. It is saved as soon as it changes; on an error it goes
 * back to the saved value and the message is shown under it.
 */
export function DedupSetting({ enabled }: DedupSettingProps) {
  const [shown, setShown] = useOptimistic(enabled)
  const [saving, startSaving] = useTransition()
  const [error, setError] = useState<string>()

  const change = (next: boolean) => {
    setError(undefined)
    startSaving(async () => {
      setShown(next)
      const result = await setDedupAction(next)
      if (result.message) setError(result.message)
    })
  }

  return (
    <div className="py-4">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p id="dedup-title" className="text-sm font-medium">
            Deduplication
          </p>
          <p
            id="dedup-description"
            className="mt-1 max-w-xl text-sm text-muted-foreground"
          >
            When you upload a file you already have, CloudVault keeps a single
            stored copy and marks the new file as a duplicate. Duplicates still
            count toward your storage. Applies to new uploads.
          </p>
        </div>
        <Switch
          checked={shown}
          onCheckedChange={change}
          disabled={saving}
          aria-labelledby="dedup-title"
          aria-describedby="dedup-description"
          className="mt-0.5"
        />
      </div>
      <FormAlert message={error} className="mt-3" />
    </div>
  )
}
