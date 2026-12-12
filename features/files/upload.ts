"use client"

import {
    cancelUploadAction,
    confirmUploadAction,
    startUploadAction,
} from "./actions"
import type { PresignedUpload } from "./types"

const STORAGE_FAILED =
  "The file could not be sent to the storage. Please try again."

/**
 * Sends the file straight to the object storage with the presigned POST: every field
 * first, the file last. XMLHttpRequest is used instead of fetch for the upload progress.
 */
function postToStorage(
  upload: PresignedUpload,
  file: File,
  onProgress: (percent: number) => void
) {
  const form = new FormData()
  for (const [key, value] of Object.entries(upload.fields)) {
    form.append(key, value)
  }
  form.append("file", file)

  return new Promise<void>((resolve, reject) => {
    const request = new XMLHttpRequest()
    request.open("POST", upload.url)
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100))
      }
    }
    request.onload = () =>
      request.status >= 200 && request.status < 300
        ? resolve()
        : reject(new Error(STORAGE_FAILED))
    request.onerror = () => reject(new Error(STORAGE_FAILED))
    request.send(form)
  })
}

/**
 * The three steps of an upload: start it in the API (checks and a presigned POST),
 * send the file to the storage, then confirm it. Returns the error to show, if any.
 */
export async function uploadFile(
  bucketId: string,
  folderId: string | null,
  file: File,
  onProgress: (percent: number) => void
): Promise<{ message?: string }> {
  const started = await startUploadAction(bucketId, {
    filename: file.name,
    sizeBytes: file.size,
    contentType: file.type || null,
    folderId,
  })
  if (!started.upload) return { message: started.message }

  try {
    await postToStorage(started.upload, file, onProgress)
  } catch (error) {
    await cancelUploadAction(started.upload.fileId)
    return { message: (error as Error).message }
  }
  return confirmUploadAction(bucketId, started.upload.fileId)
}
