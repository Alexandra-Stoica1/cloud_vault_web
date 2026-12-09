"use client"

import { useState } from "react"

import type { Folder } from "../types"
import { DeleteFolderDialog } from "./delete-folder-dialog"
import { MoveFolderDialog } from "./move-folder-dialog"
import { RenameFolderDialog } from "./rename-folder-dialog"

type OpenDialog = "rename" | "move" | "delete" | null

/**
 * The rename, move and delete dialogs of one folder. Returns the functions that open
 * them and the dialogs to render, so any trigger (a menu item, a button) can reuse them.
 */
export function useFolderDialogs(
  folder: Folder,
  folders: Folder[],
  isInOpenPath: boolean
) {
  const [openDialog, setOpenDialog] = useState<OpenDialog>(null)

  const toggle = (dialog: Exclude<OpenDialog, null>) => (open: boolean) =>
    setOpenDialog(open ? dialog : null)

  const dialogs = (
    <>
      <RenameFolderDialog
        folder={folder}
        open={openDialog === "rename"}
        onOpenChange={toggle("rename")}
      />
      <MoveFolderDialog
        folder={folder}
        folders={folders}
        open={openDialog === "move"}
        onOpenChange={toggle("move")}
      />
      <DeleteFolderDialog
        folder={folder}
        isInOpenPath={isInOpenPath}
        open={openDialog === "delete"}
        onOpenChange={toggle("delete")}
      />
    </>
  )

  return {
    openRename: () => setOpenDialog("rename"),
    openMove: () => setOpenDialog("move"),
    openDelete: () => setOpenDialog("delete"),
    dialogs,
  }
}
