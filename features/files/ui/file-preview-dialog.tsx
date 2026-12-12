"use client"

import {
  Download,
  ExternalLink,
  FileQuestion,
  LoaderCircle,
} from "lucide-react"
import { useEffect, useState } from "react"

import { EmptyState } from "@/components/empty-state"
import { FormAlert } from "@/components/form/form-alert"
import { Button, buttonVariants } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { formatBytes, formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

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
        className="h-[calc(100vh-14rem)] w-full rounded-lg bg-card"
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
  // A PDF is read page by page: it gets a wider dialog and almost all of the height.
  const isPdf = file.mimeType === "application/pdf"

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
      <DialogContent className={isPdf ? "sm:max-w-5xl" : "sm:max-w-3xl"}>
        <DialogHeader>
          <DialogTitle className="truncate pr-8">{file.filename}</DialogTitle>
          <DialogDescription>
            {formatBytes(file.sizeBytes)} · Uploaded{" "}
            {formatDate(file.createdAt)}
          </DialogDescription>
        </DialogHeader>
        <div
          className={cn(
            "flex items-center justify-center rounded-lg bg-muted",
            isPdf && link ? "p-0" : "min-h-72 p-4"
          )}
        >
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
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {link?.inline && (
            // The browser's own viewer on the whole screen, e.g. for a long PDF.
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline" }), "h-10")}
            >
              <ExternalLink aria-hidden="true" />
              Open in new tab
            </a>
          )}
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
