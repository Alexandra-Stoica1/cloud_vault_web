import { FolderOpen, Folder as FolderIcon, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { canManageFolder, type FolderViewer } from "../permissions"
import { childFolders } from "../tree"
import type { Folder } from "../types"
import { FolderActionsMenu } from "./folder-actions-menu"
import { FolderLink } from "./folder-link"

type FolderTreeProps = {
  bucketId: string
  folders: Folder[]
  /** The open folder and its parents; empty at the bucket root. */
  openPath: Folder[]
  viewer: FolderViewer
}

/** The bucket's folders as nested links; the open folder is highlighted. */
export function FolderTree({
  bucketId,
  folders,
  openPath,
  viewer,
}: FolderTreeProps) {
  const openIds = new Set(openPath.map(({ id }) => id))
  const currentId = openPath.at(-1)?.id ?? null

  const renderLevel = (parentId: string | null) => {
    const children = childFolders(folders, parentId)
    if (children.length === 0) return null

    return (
      <ul className={cn("space-y-1", parentId && "mt-1 pl-3")}>
        {children.map((folder) => {
          const isInOpenPath = openIds.has(folder.id)
          return (
            <li key={folder.id}>
              <div className="flex items-center gap-1">
                <TreeLink
                  bucketId={bucketId}
                  folderId={folder.id}
                  label={folder.name}
                  icon={isInOpenPath ? FolderOpen : FolderIcon}
                  active={folder.id === currentId}
                />
                {canManageFolder(folder, viewer) && (
                  <FolderActionsMenu
                    folder={folder}
                    folders={folders}
                    isInOpenPath={isInOpenPath}
                  />
                )}
              </div>
              {renderLevel(folder.id)}
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <nav aria-label="Folder tree" className="space-y-1">
      <TreeLink
        bucketId={bucketId}
        folderId={null}
        label="Bucket root"
        icon={FolderOpen}
        active={currentId === null}
      />
      {renderLevel(null)}
    </nav>
  )
}

type TreeLinkProps = {
  bucketId: string
  folderId: string | null
  label: string
  icon: LucideIcon
  active: boolean
}

function TreeLink({
  bucketId,
  folderId,
  label,
  icon: Icon,
  active,
}: TreeLinkProps) {
  return (
    <FolderLink
      bucketId={bucketId}
      folderId={folderId}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg px-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        active
          ? "bg-secondary text-foreground"
          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
      )}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
      <span className="truncate">{label}</span>
    </FolderLink>
  )
}
