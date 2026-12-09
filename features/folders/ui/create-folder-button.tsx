"use client"

import { FolderPlus } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

import type { Folder } from "../types"
import { CreateFolderDialog } from "./create-folder-dialog"
import { useFolderPath } from "./open-folder"

type CreateFolderButtonProps = {
  bucketId: string
  /** Every folder of the bucket, to find the open one. */
  folders: Folder[]
}

/** "New folder" button that opens the create dialog for the open folder. */
export function CreateFolderButton({
  bucketId,
  folders,
}: CreateFolderButtonProps) {
  const [open, setOpen] = useState(false)
  const parent = useFolderPath(folders).at(-1) ?? null

  return (
    <>
      <Button variant="outline" className="h-10" onClick={() => setOpen(true)}>
        <FolderPlus aria-hidden="true" />
        New folder
      </Button>
      <CreateFolderDialog
        bucketId={bucketId}
        parent={parent}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}
