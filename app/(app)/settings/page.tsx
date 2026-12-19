import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { requireUser } from "@/features/auth/server/session"
import { getSettings } from "@/features/settings/server/queries"
import { DedupSetting } from "@/features/settings/ui/dedup-setting"
import { DeleteAccountSetting } from "@/features/settings/ui/delete-account-setting"

export const metadata: Metadata = { title: "Settings" }

export default async function SettingsPage() {
  const [user, settings] = await Promise.all([requireUser(), getSettings()])

  return (
    <>
      <PageHeader
        title="Settings"
        description="Choose how CloudVault handles your files and your account."
      />
      <div className="max-w-3xl space-y-6">
        <section
          aria-labelledby="storage-settings-title"
          className="rounded-lg border bg-card px-5 pt-5 pb-1 sm:px-6"
        >
          <h2 id="storage-settings-title" className="text-base font-semibold">
            Storage
          </h2>
          <div className="divide-y">
            <DedupSetting enabled={settings.dedupEnabled} />
          </div>
        </section>
        <section
          aria-labelledby="account-settings-title"
          className="rounded-lg border border-destructive/30 bg-card px-5 pt-5 pb-1 sm:px-6"
        >
          <h2 id="account-settings-title" className="text-base font-semibold">
            Account
          </h2>
          <div className="divide-y">
            <DeleteAccountSetting username={user.username} />
          </div>
        </section>
      </div>
    </>
  )
}
