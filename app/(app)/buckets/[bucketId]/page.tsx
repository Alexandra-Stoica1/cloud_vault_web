import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

import { PageHeader } from "@/components/page-header"
import { TextLink } from "@/components/text-link"
import { requireUser } from "@/features/auth/server/session"
import { getBucket } from "@/features/buckets/server/queries"
import { BucketPageMenu } from "@/features/buckets/ui/bucket-page-menu"
import { BucketSummary } from "@/features/buckets/ui/bucket-summary"
import { getFolders } from "@/features/folders/server/queries"
import { folderPath } from "@/features/folders/tree"
import { CreateFolderButton } from "@/features/folders/ui/create-folder-button"
import { FolderBrowser } from "@/features/folders/ui/folder-browser"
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
  const folderParam = query[FOLDER_PARAM]
  // An unknown id (e.g. a deleted folder) gives an empty path: the bucket root.
  const path = folderPath(
    folders,
    typeof folderParam === "string" ? folderParam : null
  )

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
            <CreateFolderButton
              bucketId={bucket.id}
              parent={path.at(-1) ?? null}
            />
            <BucketPageMenu bucket={bucket} currentUserId={user.id} />
          </>
        }
      />
      <FolderBrowser
        bucket={bucket}
        folders={folders}
        path={path}
        viewer={{
          userId: user.id,
          isBucketOwner: bucket.owner.id === user.id,
        }}
      />
    </>
  )
}