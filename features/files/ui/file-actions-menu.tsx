"use client"

import {
    Download,
    Eye,
    FolderInput,
    MoreHorizontal,
    Pencil,
    Trash2,
} from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Folder } from "@/features/folders/types"

import type { FileItem } from "../types"
import { DeleteFileDialog } from "./delete-file-dialog"
import { downloadFile } from "./download"
import { MoveFileDialog } from "./move-file-dialog"
import { RenameFileDialog } from "./rename-file-dialog"

type OpenDialog = "rename" | "move" | "delete" | null

type FileActionsMenuProps = {
  file: FileItem
  /** Every folder of the bucket, for the move dialog. */
  folders: Folder[]
  /** The bucket owner or the uploader: rename, move and delete are shown. */
  canManage: boolean
  onPreview: () => void
}

/** The "…" menu of a file: preview and download, then rename, move and delete. */
export function FileActionsMenu({
  file,
  folders,
  canManage,
  onPreview,
}: FileActionsMenuProps) {
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null)

  const toggle = (dialog: Exclude<OpenDialog, null>) => (open: boolean) =>
    setOpenDialog(open ? dialog : null)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Actions for ${file.filename}`}
            />
          }
        >
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onClick={onPreview}>
            <Eye aria-hidden="true" />
            Preview
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => void downloadFile(file.id)}>
            <Download aria-hidden="true" />
            Download
          </DropdownMenuItem>
          {canManage && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setOpenDialog("rename")}>
                <Pencil aria-hidden="true" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setOpenDialog("move")}>
                <FolderInput aria-hidden="true" />
                Move
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => setOpenDialog("delete")}
              >
                <Trash2 aria-hidden="true" />
                Delete
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {canManage && (
        <>
          <RenameFileDialog
            file={file}
            open={openDialog === "rename"}
            onOpenChange={toggle("rename")}
          />
          <MoveFileDialog
            file={file}
            folders={folders}
            open={openDialog === "move"}
            onOpenChange={toggle("move")}
          />
          <DeleteFileDialog
            file={file}
            open={openDialog === "delete"}
            onOpenChange={toggle("delete")}
          />
        </>
      )}
    </>
  )
}
