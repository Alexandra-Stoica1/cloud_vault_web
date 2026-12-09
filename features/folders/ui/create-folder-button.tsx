"use client"

import { FolderPlus } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"

import type { Folder } from "../types"
import { CreateFolderDialog } from "./create-folder-dialog"

type CreateFolderButtonProps = {
  bucketId: string
  /** The open folder; null = the bucket root. */
  parent: Pick<Folder, "id" | "name"> | null
}

/** "New folder" button that opens the create dialog. */
export function CreateFolderButton({
  bucketId,
  parent,
}: CreateFolderButtonProps) {
  const [open, setOpen] = useState(false)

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
