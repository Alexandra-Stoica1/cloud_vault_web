import { Folder as FolderIcon } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatDate } from "@/lib/format"

import { canManageFolder, type FolderViewer } from "../permissions"
import type { Folder } from "../types"
import { FolderActionsMenu } from "./folder-actions-menu"
import { FolderLink } from "./folder-link"

type FolderListProps = {
  /** The subfolders of the open folder. */
  folders: Folder[]
  /** Every folder of the bucket, for the move dialog. */
  allFolders: Folder[]
  viewer: FolderViewer
}

/** The subfolders of the open folder; a click opens one. */
export function FolderList({ folders, allFolders, viewer }: FolderListProps) {
  return (
    <Table>
      <TableHeader className="bg-muted">
        <TableRow>
          <TableHead className="px-4">Name</TableHead>
          <TableHead className="hidden sm:table-cell">Created</TableHead>
          <TableHead className="w-12">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {folders.map((folder) => (
          <TableRow key={folder.id}>
            <TableCell className="px-4 py-3">
              <FolderLink
                bucketId={folder.bucketId}
                folderId={folder.id}
                className="flex items-center gap-3 rounded-lg font-medium outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                  <FolderIcon aria-hidden="true" className="size-4" />
                </span>
                <span className="max-w-40 min-w-0 truncate sm:max-w-sm">
                  {folder.name}
                </span>
              </FolderLink>
            </TableCell>
            <TableCell className="hidden text-muted-foreground sm:table-cell">
              {formatDate(folder.createdAt)}
            </TableCell>
            <TableCell>
              {canManageFolder(folder, viewer) && (
                <FolderActionsMenu folder={folder} folders={allFolders} />
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
