"use client"

import { Download, FileQuestion, LoaderCircle } from "lucide-react"
import { useEffect, useState } from "react"

import { EmptyState } from "@/components/empty-state"
import { FormAlert } from "@/components/form/form-alert"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { formatBytes, formatDate } from "@/lib/format"

import { getDownloadLinkAction } from "../actions"
import type { DownloadLink, FileItem } from "../types"
import { downloadFile } from "./download"

type FilePreviewDialogProps = {
  file: FileItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** The file in the page: image, PDF, video or audio; other types offer a download. */
function Preview({ file, link }: { file: FileItem; link: DownloadLink }) {
  const type = file.mimeType ?? ""
  if (link.inline && type.startsWith("image/")) {
    return (
      // A presigned MinIO URL that expires: next/image would cache and resize it.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={link.url}
        alt={file.filename}
        className="max-h-[60vh] max-w-full rounded-lg object-contain"
      />
    )
  }
  if (link.inline && type === "application/pdf") {
    return (
      <iframe
        title={file.filename}
        src={link.url}
        className="h-[60vh] w-full rounded-lg bg-card"
      />
    )
  }
  if (link.inline && type.startsWith("video/")) {
    return (
      <video
        controls
        src={link.url}
        className="max-h-[60vh] w-full rounded-lg"
      />
    )
  }
  if (link.inline && type.startsWith("audio/")) {
    return <audio controls src={link.url} className="w-full max-w-xl" />
  }
  return (
    <EmptyState
      icon={<FileQuestion aria-hidden="true" />}
      title="No preview available"
      description="This file type can't be shown in the browser. Download it to open it."
    />
  )
}

/** Shows the file with a short-lived inline link and offers a download. */
export function FilePreviewDialog({
  file,
  open,
  onOpenChange,
}: FilePreviewDialogProps) {
  const [link, setLink] = useState<DownloadLink | null>(null)
  const [error, setError] = useState<string>()
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    if (!open) return
    let active = true
    void getDownloadLinkAction(file.id, true).then((result) => {
      if (!active) return
      if (result.link) setLink(result.link)
      else setError(result.message)
    })
    return () => {
      active = false
    }
  }, [open, file.id])

  const download = async () => {
    setDownloading(true)
    const result = await downloadFile(file.id)
    setDownloading(false)
    if (result.message) setError(result.message)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="truncate pr-8">{file.filename}</DialogTitle>
          <DialogDescription>
            {formatBytes(file.sizeBytes)} · Uploaded{" "}
            {formatDate(file.createdAt)}
          </DialogDescription>
        </DialogHeader>
        <div className="flex min-h-72 items-center justify-center rounded-lg bg-muted p-4">
          {link ? (
            <Preview file={file} link={link} />
          ) : (
            !error && (
              <LoaderCircle
                aria-label="Loading the preview"
                className="size-6 animate-spin text-muted-foreground"
              />
            )
          )}
        </div>
        <FormAlert message={error} />
        <div className="flex justify-end">
          <Button
            variant="outline"
            className="h-10"
            disabled={downloading}
            onClick={() => void download()}
          >
            <Download aria-hidden="true" />
            Download
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
