"use client"

import { Upload } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import type { Folder } from "@/features/folders/types"
import { useFolderPath } from "@/features/folders/ui/open-folder"

import { UploadDialog } from "./upload-dialog"

type UploadButtonProps = {
  bucketId: string
  /** Every folder of the bucket, to find the open one. */
  folders: Folder[]
  maxFileSizeBytes: number
}

/** "Upload" button that opens the upload dialog for the open folder. */
export function UploadButton({
  bucketId,
  folders,
  maxFileSizeBytes,
}: UploadButtonProps) {
  const [open, setOpen] = useState(false)
  const folder = useFolderPath(folders).at(-1) ?? null

  return (
    <>
      <Button className="h-10" onClick={() => setOpen(true)}>
        <Upload aria-hidden="true" />
        Upload
      </Button>
      <UploadDialog
        bucketId={bucketId}
        folder={folder}
        maxFileSizeBytes={maxFileSizeBytes}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}
