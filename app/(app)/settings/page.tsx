import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { getSettings } from "@/features/settings/server/queries"
import { DedupSetting } from "@/features/settings/ui/dedup-setting"

export const metadata: Metadata = { title: "Settings" }

export default async function SettingsPage() {
  const settings = await getSettings()

  return (
    <>
      <PageHeader
        title="Settings"
        description="Choose how CloudVault handles your files."
      />
      <section
        aria-labelledby="storage-settings-title"
        className="max-w-3xl rounded-lg border bg-card px-5 pt-5 pb-1 sm:px-6"
      >
        <h2 id="storage-settings-title" className="text-base font-semibold">
          Storage
        </h2>
        <div className="divide-y">
          <DedupSetting enabled={settings.dedupEnabled} />
        </div>
      </section>
    </>
  )
}
