import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

import { DetailGrid } from "@/components/detail-grid"
import { PageHeader } from "@/components/page-header"
import { TextLink } from "@/components/text-link"
import { requireUser } from "@/features/auth/server/session"
import { getBucket } from "@/features/buckets/server/queries"
import { BucketAccessBadge } from "@/features/buckets/ui/bucket-access-badge"
import { BucketOwnerActions } from "@/features/buckets/ui/bucket-owner-actions"
import { getFolders } from "@/features/folders/server/queries"
import { FolderBrowser } from "@/features/folders/ui/folder-browser"
import { formatBytes, formatDate } from "@/lib/format"
import { FOLDER_PARAM, routes } from "@/lib/routes"

type BucketPageProps = {
  params: Promise<{ bucketId: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({
  params,
}: BucketPageProps): Promise<Metadata> {
  const bucket = await getBucket((await params).bucketId)
  return { title: bucket.name }
}

export default async function BucketPage({
  params,
  searchParams,
}: BucketPageProps) {
  const [{ bucketId }, query] = await Promise.all([params, searchParams])
  const [user, bucket, folders] = await Promise.all([
    requireUser(),
    getBucket(bucketId),
    getFolders(bucketId),
  ])
  const isOwner = bucket.owner.id === user.id
  const folderParam = query[FOLDER_PARAM]

  return (
    <>
      <PageHeader
        eyebrow={
          <TextLink
            href={routes.buckets}
            className="inline-flex items-center gap-1 text-sm"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Buckets
          </TextLink>
        }
        title={bucket.name}
        description={bucket.description}
        actions={isOwner && <BucketOwnerActions bucket={bucket} />}
      />
      <BucketAccessBadge bucket={bucket} currentUserId={user.id} />
      <DetailGrid
        className="mt-4"
        items={[
          { label: "Size", value: formatBytes(bucket.usedBytes) },
          { label: "Owner", value: isOwner ? "You" : bucket.owner.username },
          {
            label: "Members",
            value: bucket.isShared ? bucket.memberCount : "Only you",
          },
          { label: "Created", value: formatDate(bucket.createdAt) },
          { label: "Last updated", value: formatDate(bucket.updatedAt) },
        ]}
      />
      <FolderBrowser
        bucket={bucket}
        folders={folders}
        folderId={typeof folderParam === "string" ? folderParam : null}
        viewer={{ userId: user.id, isBucketOwner: isOwner }}
      />
    </>
  )
}
