"use client"

import { EmptyState } from "@/components/empty-state"
import { FormAlert } from "@/components/form/form-alert"
import { Button } from "@/components/ui/button"
import { FileList } from "@/features/files/ui/file-list"
import { FileListSkeleton } from "@/features/files/ui/file-list-skeleton"
import { useFolderFiles } from "@/features/files/ui/files-store"
import { UploadButton } from "@/features/files/ui/upload-button"
import { FolderOpen } from "lucide-react"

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
  /** The largest file the user's plan accepts, for the upload dialog. */
  maxFileSizeBytes: number
}

/**
 * The bucket's contents: breadcrumbs, the folder tree, then the open folder's subfolders
 * and files. The open folder comes from the URL, so opening one needs no page request;
 * its files are loaded by the browser and kept while the user moves around.
 */
export function FolderBrowser({
  bucket,
  folders,
  viewer,
  maxFileSizeBytes,
}: FolderBrowserProps) {
  const path = useFolderPath(folders)
  const current = path.at(-1) ?? null
  const subfolders = childFolders(folders, current?.id ?? null)
  const { files, error, retry } = useFolderFiles(bucket.id, current?.id ?? null)
  const isEmpty = subfolders.length === 0 && files?.length === 0

  return (
    <section aria-label="Bucket contents">
      {/* At the root the trail would only repeat the bucket name from the header. */}
      {path.length > 0 && (
        <div className="mb-3">
          <FolderBreadcrumbs bucket={bucket} path={path} />
        </div>
      )}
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
          {error && (
            <div className="flex flex-wrap items-center gap-3 p-4">
              <FormAlert message={error} className="flex-1" />
              <Button variant="outline" className="h-10" onClick={retry}>
                Try again
              </Button>
            </div>
          )}
          {isEmpty ? (
            <EmptyState
              icon={<FolderOpen aria-hidden="true" />}
              title="This folder is empty"
              description="Upload files here or create a folder to organize this bucket."
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <CreateFolderButton bucketId={bucket.id} folders={folders} />
                  <UploadButton
                    bucketId={bucket.id}
                    folders={folders}
                    maxFileSizeBytes={maxFileSizeBytes}
                  />
                </div>
              }
            />
          ) : (
            <>
              {subfolders.length > 0 && (
                <FolderList
                  folders={subfolders}
                  allFolders={folders}
                  viewer={viewer}
                />
              )}
              {files === null && !error && <FileListSkeleton />}
              {files && files.length > 0 && (
                <div className={subfolders.length > 0 ? "border-t" : undefined}>
                  <FileList files={files} folders={folders} viewer={viewer} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
