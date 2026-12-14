/** A confirmed file. The name avoids a clash with the browser's File type. */
export type FileItem = {
  id: string
  bucketId: string
  /** null for a file at the bucket root. */
  folderId: string | null
  /** null when the uploader's account was deleted. */
  uploaderId: string | null
  filename: string
  sizeBytes: number
  /** Detected from the content when the upload is confirmed, e.g. "image/png". */
  mimeType: string | null
  /** Same content as another file of the uploader: one stored copy is shared. */
  isDuplicate: boolean
  createdAt: string
}

/** Where the browser sends the file: every field, then the file last, as "file". */
export type PresignedUpload = {
  fileId: string
  url: string
  fields: Record<string, string>
}

/** A short-lived link to the file in the object storage. */
export type DownloadLink = {
  url: string
  /** true when the browser can show the file (image, PDF, video, audio). */
  inline: boolean
}
