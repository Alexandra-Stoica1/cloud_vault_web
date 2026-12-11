import type { Metadata } from "next"

import { DetailGrid } from "@/components/detail-grid"
import { PageHeader } from "@/components/page-header"
import { TextLink } from "@/components/text-link"
import { requireUser } from "@/features/auth/server/session"
import { formatDate } from "@/lib/format"
import { routes } from "@/lib/routes"

export const metadata: Metadata = { title: "Home" }

export default async function HomePage() {
  const user = await requireUser()

  return (
    <>
      <PageHeader
        title={`Welcome, ${user.username}`}
        description="Your account at a glance."
      />
      <DetailGrid
        items={[
          {
            label: "Plan",
            value: (
              <TextLink href={routes.plans} className="capitalize">
                {user.tier}
              </TextLink>
            ),
          },
          {
            label: "Email",
            value: user.emailVerified ? "Verified" : "Not verified",
          },
          { label: "Member since", value: formatDate(user.createdAt) },
        ]}
      />
    </>
  )
}
