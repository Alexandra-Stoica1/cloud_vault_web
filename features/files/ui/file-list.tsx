"use client"

import { useState } from "react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { FolderViewer } from "@/features/folders/permissions"
import type { Folder } from "@/features/folders/types"
import { formatBytes, formatDate } from "@/lib/format"

import { Badge } from "@/components/ui/badge"
import { fileIcon, fileTypeLabel } from "../labels"
import { canManageFile } from "../permissions"
import type { FileItem } from "../types"
import { FileActionsMenu } from "./file-actions-menu"
import { FilePreviewDialog } from "./file-preview-dialog"
type FileListProps = {
  files: FileItem[]
  /** Every folder of the bucket, for the move dialog. */
  folders: Folder[]
  viewer: FolderViewer
}

/** The files of the open folder; a click on a name opens the preview. */
export function FileList({ files, folders, viewer }: FileListProps) {
  const [previewId, setPreviewId] = useState<string | null>(null)
  const previewFile = files.find((file) => file.id === previewId)

  return (
    <>
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead className="px-4">Name</TableHead>
            <TableHead className="hidden sm:table-cell">Size</TableHead>
            <TableHead className="hidden md:table-cell">Type</TableHead>
            <TableHead className="hidden lg:table-cell">Uploaded</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map((file) => {
            const Icon = fileIcon(file.mimeType)
            return (
              <TableRow key={file.id}>
                <TableCell className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => setPreviewId(file.id)}
                    className="flex items-center gap-3 rounded-lg text-left font-medium outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="max-w-40 min-w-0 truncate sm:max-w-sm">
                      {file.filename}
                    </span>
                    {file.isDuplicate && (
                      <Badge
                        variant="secondary"
                        title="Same content as another of your files: stored once"
                      >
                        Duplicate
                      </Badge>
                    )}
                  </button>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  {formatBytes(file.sizeBytes)}
                </TableCell>
                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {fileTypeLabel(file)}
                </TableCell>
                <TableCell className="hidden text-muted-foreground lg:table-cell">
                  {formatDate(file.createdAt)}
                </TableCell>
                <TableCell>
                  <FileActionsMenu
                    file={file}
                    folders={folders}
                    canManage={canManageFile(file, viewer)}
                    onPreview={() => setPreviewId(file.id)}
                  />
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      {previewFile && (
        <FilePreviewDialog
          key={previewFile.id}
          file={previewFile}
          open
          onOpenChange={(open) => !open && setPreviewId(null)}
        />
      )}
    </>
  )
}
