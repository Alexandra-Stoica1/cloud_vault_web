"use client"

import { FolderInput, MoreHorizontal, Pencil, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { Folder } from "../types"
import { useFolderDialogs } from "./use-folder-dialogs"

type FolderActionsMenuProps = {
  folder: Folder
  /** Every folder of the bucket, for the move dialog. */
  folders: Folder[]
  /** The folder is open or contains the open folder. */
  isInOpenPath?: boolean
}

/** The "…" menu of a folder: rename, move and delete. */
export function FolderActionsMenu({
  folder,
  folders,
  isInOpenPath = false,
}: FolderActionsMenuProps) {
  const { openRename, openMove, openDelete, dialogs } = useFolderDialogs(
    folder,
    folders,
    isInOpenPath
  )

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Actions for ${folder.name}`}
            />
          }
        >
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onClick={openRename}>
            <Pencil aria-hidden="true" />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem onClick={openMove}>
            <FolderInput aria-hidden="true" />
            Move
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={openDelete}>
            <Trash2 aria-hidden="true" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {dialogs}
    </>
  )
}
