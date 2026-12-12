"use client"

import { CircleAlert, CircleCheck, File, UploadCloud, X } from "lucide-react"
import { useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { formatBytes } from "@/lib/format"
import { cn } from "@/lib/utils"

import { uploadFile } from "../upload"
import { invalidateFiles } from "./files-store"

type UploadStatus = "waiting" | "uploading" | "done" | "failed"

type UploadItem = {
  key: string
  file: File
  status: UploadStatus
  progress: number
  message?: string
}

type UploadDialogProps = {
  bucketId: string
  /** The open folder; null = the bucket root. */
  folder: { id: string; name: string } | null
  /** The largest file the user's plan accepts. */
  maxFileSizeBytes: number
  open: boolean
  onOpenChange: (open: boolean) => void
}

let nextKey = 0

/**
 * Picks files (button or drag and drop) and uploads them one after another, each with
 * its progress. Files above the plan's limit are marked before anything is sent.
 */
export function UploadDialog({
  bucketId,
  folder,
  maxFileSizeBytes,
  open,
  onOpenChange,
}: UploadDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [items, setItems] = useState<UploadItem[]>([])
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)

  const isTooLarge = (file: File) => file.size > maxFileSizeBytes
  const pending = items.filter(
    (item) => item.status !== "done" && !isTooLarge(item.file)
  )

  const update = (key: string, changes: Partial<UploadItem>) =>
    setItems((current) =>
      current.map((item) => (item.key === key ? { ...item, ...changes } : item))
    )

  const addFiles = (files: FileList | null) => {
    if (!files) return
    const added = Array.from(files, (file) => ({
      key: String(nextKey++),
      file,
      status: "waiting" as const,
      progress: 0,
    }))
    setItems((current) => [...current, ...added])
  }

  const changeOpen = (next: boolean) => {
    if (uploading) return // the uploads are still running
    if (!next) setItems([])
    onOpenChange(next)
  }

  const uploadAll = async () => {
    setUploading(true)
    let failed = false
    for (const item of pending) {
      update(item.key, { status: "uploading", progress: 0, message: undefined })
      const result = await uploadFile(
        bucketId,
        folder?.id ?? null,
        item.file,
        (progress) => update(item.key, { progress })
      )
      if (result.message) failed = true
      update(item.key, {
        status: result.message ? "failed" : "done",
        progress: 100,
        message: result.message,
      })
    }
    setUploading(false)
    invalidateFiles(bucketId)
    // Close when everything worked; otherwise keep the dialog open with the errors.
    if (!failed) {
      setItems([])
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload files</DialogTitle>
          <DialogDescription>
            {folder ? `To "${folder.name}". ` : "To the bucket root. "}
            Files can be up to {formatBytes(maxFileSizeBytes)} on your plan.
          </DialogDescription>
        </DialogHeader>

        <div
          className={cn(
            "rounded-lg border border-dashed p-6 text-center transition-colors",
            dragging ? "border-primary bg-secondary" : "border-border"
          )}
          onDragOver={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault()
            setDragging(false)
            if (!uploading) addFiles(event.dataTransfer.files)
          }}
        >
          <UploadCloud
            aria-hidden="true"
            className="mx-auto size-8 text-primary"
          />
          <p className="mt-3 text-sm font-medium">Drop files here</p>
          <Button
            variant="outline"
            className="mt-3 h-10"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            Choose files
          </Button>
          <input
            ref={inputRef}
            type="file"
            multiple
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(event) => {
              addFiles(event.target.files)
              event.target.value = "" // the same file can be chosen again
            }}
          />
        </div>

        {items.length > 0 && (
          <ul className="max-h-64 space-y-2 overflow-y-auto">
            {items.map((item) => (
              <UploadRow
                key={item.key}
                item={item}
                tooLarge={isTooLarge(item.file)}
                maxFileSizeBytes={maxFileSizeBytes}
                onRemove={
                  uploading || item.status === "uploading"
                    ? undefined
                    : () =>
                        setItems((current) =>
                          current.filter(({ key }) => key !== item.key)
                        )
                }
              />
            ))}
          </ul>
        )}

        <DialogFooter>
          <Button
            variant="outline"
            className="h-10"
            disabled={uploading}
            onClick={() => changeOpen(false)}
          >
            {items.some((item) => item.status === "done") ? "Close" : "Cancel"}
          </Button>
          <Button
            className="h-10"
            disabled={uploading || pending.length === 0}
            onClick={() => void uploadAll()}
          >
            {uploading
              ? "Uploading…"
              : pending.length === 0
                ? "Upload"
                : `Upload ${pending.length} ${pending.length === 1 ? "file" : "files"}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

type UploadRowProps = {
  item: UploadItem
  tooLarge: boolean
  maxFileSizeBytes: number
  /** Missing while the file is being uploaded. */
  onRemove?: () => void
}

function UploadRow({
  item,
  tooLarge,
  maxFileSizeBytes,
  onRemove,
}: UploadRowProps) {
  const failed = tooLarge || item.status === "failed"
  const detail = tooLarge
    ? `Larger than the ${formatBytes(maxFileSizeBytes)} limit of your plan`
    : item.message

  return (
    <li className="rounded-lg bg-muted p-3">
      <div className="flex items-center gap-3">
        {item.status === "done" ? (
          <CircleCheck
            aria-hidden="true"
            className="size-4 shrink-0 text-primary"
          />
        ) : failed ? (
          <CircleAlert
            aria-hidden="true"
            className="size-4 shrink-0 text-destructive"
          />
        ) : (
          <File
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{item.file.name}</p>
          <p
            className={cn(
              "text-xs",
              failed ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {formatBytes(item.file.size)}
            {detail && ` · ${detail}`}
            {item.status === "done" && " · Uploaded"}
          </p>
        </div>
        {onRemove && item.status !== "done" && (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Remove ${item.file.name}`}
            onClick={onRemove}
          >
            <X aria-hidden="true" />
          </Button>
        )}
      </div>
      {item.status === "uploading" && (
        <div
          role="progressbar"
          aria-label={`Uploading ${item.file.name}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={item.progress}
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-background"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width]"
            style={{ width: `${item.progress}%` }}
          />
        </div>
      )}
    </li>
  )
}
