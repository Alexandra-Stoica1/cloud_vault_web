import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { TextLink } from "@/components/text-link"
import { requireUser } from "@/features/auth/server/session"
import { getBucket } from "@/features/buckets/server/queries"
import { BucketPageMenu } from "@/features/buckets/ui/bucket-page-menu"
import { BucketSummary } from "@/features/buckets/ui/bucket-summary"
import { UploadButton } from "@/features/files/ui/upload-button"
import { getFolders } from "@/features/folders/server/queries"
import { CreateFolderButton } from "@/features/folders/ui/create-folder-button"
import { FolderBrowser } from "@/features/folders/ui/folder-browser"
import { getCurrentPlan } from "@/features/plans/server/queries"
import { routes } from "@/lib/routes"

type BucketPageProps = {
  params: Promise<{ bucketId: string }>
}

export async function generateMetadata({
  params,
}: BucketPageProps): Promise<Metadata> {
  const bucket = await getBucket((await params).bucketId)
  return { title: bucket.name }
}

/** The open folder (?folder=<id>) is read on the client, so switching folders stays instant. */
export default async function BucketPage({ params }: BucketPageProps) {
  const { bucketId } = await params
  const [user, bucket, folders, currentPlan] = await Promise.all([
    requireUser(),
    getBucket(bucketId),
    getFolders(bucketId),
    getCurrentPlan(),
  ])
  // The uploader's plan decides the largest file, in any bucket.
  const maxFileSizeBytes = currentPlan.plan.maxFileSizeBytes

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
        description={<BucketSummary bucket={bucket} currentUserId={user.id} />}
        actions={
          <>
            <CreateFolderButton bucketId={bucket.id} folders={folders} />
            <UploadButton
              bucketId={bucket.id}
              folders={folders}
              maxFileSizeBytes={maxFileSizeBytes}
            />
            <BucketPageMenu bucket={bucket} currentUserId={user.id} />
          </>
        }
      />
      <FolderBrowser
        bucket={{ id: bucket.id, name: bucket.name }}
        folders={folders}
        viewer={{
          userId: user.id,
          isBucketOwner: bucket.owner.id === user.id,
        }}
        maxFileSizeBytes={maxFileSizeBytes}
      />
    </>
  )
}
