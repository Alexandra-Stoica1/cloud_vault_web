import { FolderOpen } from "lucide-react"

import { EmptyState } from "@/components/empty-state"

import type { FolderViewer } from "../permissions"
import { childFolders, folderPath } from "../tree"
import type { Folder } from "../types"
import { CreateFolderButton } from "./create-folder-button"
import { FolderBreadcrumbs } from "./folder-breadcrumbs"
import { FolderList } from "./folder-list"
import { FolderTree } from "./folder-tree"

type FolderBrowserProps = {
  bucket: { id: string; name: string }
  folders: Folder[]
  /** The folder from the URL; null or an unknown id (e.g. a deleted folder) opens the root. */
  folderId: string | null
  viewer: FolderViewer
}

/** The bucket's contents: breadcrumbs, the folder tree and the open folder's subfolders. */
export function FolderBrowser({
  bucket,
  folders,
  folderId,
  viewer,
}: FolderBrowserProps) {
  const path = folderPath(folders, folderId)
  const current = path.at(-1) ?? null
  const subfolders = childFolders(folders, current?.id ?? null)
  const createButton = (
    <CreateFolderButton bucketId={bucket.id} parent={current} />
  )

  return (
    <section aria-labelledby="contents-heading" className="mt-8">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h2 id="contents-heading" className="text-lg font-semibold">
            Contents
          </h2>
          <FolderBreadcrumbs bucket={bucket} path={path} />
        </div>
        {createButton}
      </div>
      <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="h-fit rounded-lg border bg-card p-3">
          <p className="mb-2 px-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Folders
          </p>
          <FolderTree
            bucketId={bucket.id}
            folders={folders}
            openPath={path}
            viewer={viewer}
          />
        </aside>
        <div className="min-w-0 overflow-hidden rounded-lg border bg-card">
          {subfolders.length > 0 ? (
            <FolderList
              folders={subfolders}
              allFolders={folders}
              viewer={viewer}
            />
          ) : (
            <EmptyState
              icon={<FolderOpen aria-hidden="true" />}
              title="This folder is empty"
              description="Create a folder to organize this bucket. Uploading files is coming in a later version."
              action={createButton}
            />
          )}
        </div>
      </div>
    </section>
  )
}
