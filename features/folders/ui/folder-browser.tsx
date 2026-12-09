"use client"

import { FolderOpen } from "lucide-react"

import { EmptyState } from "@/components/empty-state"

import type { FolderViewer } from "../permissions"
import { childFolders } from "../tree"
import type { Folder } from "../types"
import { CreateFolderButton } from "./create-folder-button"
import { FolderBreadcrumbs } from "./folder-breadcrumbs"
import { FolderList } from "./folder-list"
import { FolderTree } from "./folder-tree"
import { useFolderPath } from "./open-folder"

type FolderBrowserProps = {
  bucket: { id: string; name: string }
  folders: Folder[]
  viewer: FolderViewer
}

/**
 * The bucket's contents: breadcrumbs, the folder tree and the open folder's subfolders.
 * The open folder comes from the URL, so opening one needs no request to the server.
 */
export function FolderBrowser({ bucket, folders, viewer }: FolderBrowserProps) {
  const path = useFolderPath(folders)
  const current = path.at(-1) ?? null
  const subfolders = childFolders(folders, current?.id ?? null)

  return (
    <section aria-label="Bucket contents">
      <div className="mb-3">
        <FolderBreadcrumbs bucket={bucket} path={path} />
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
              action={
                <CreateFolderButton bucketId={bucket.id} folders={folders} />
              }
            />
          )}
        </div>
      </div>
    </section>
  )
}
