import {
    File,
    FileArchive,
    FileAudio,
    FileImage,
    FileSpreadsheet,
    FileText,
    FileVideo,
    type LucideIcon,
} from "lucide-react"

const ARCHIVE_TYPES = ["zip", "x-7z", "x-rar", "x-tar", "gzip"]
const SPREADSHEET_TYPES = ["spreadsheet", "excel", "csv"]

/** The icon of a file, from its MIME type. */
export function fileIcon(mimeType: string | null): LucideIcon {
  const type = mimeType ?? ""
  if (type.startsWith("image/")) return FileImage
  if (type.startsWith("video/")) return FileVideo
  if (type.startsWith("audio/")) return FileAudio
  if (SPREADSHEET_TYPES.some((part) => type.includes(part))) {
    return FileSpreadsheet
  }
  if (ARCHIVE_TYPES.some((part) => type.includes(part))) return FileArchive
  if (
    type.startsWith("text/") ||
    type === "application/pdf" ||
    type.includes("document")
  ) {
    return FileText
  }
  return File
}

/** A short type for the table, e.g. "PNG" or "PDF"; "File" when it is unknown. */
export function fileTypeLabel(file: {
  filename: string
  mimeType: string | null
}) {
  const extension = file.filename.includes(".")
    ? file.filename.split(".").pop()
    : undefined
  if (extension && extension.length <= 5) return extension.toUpperCase()
  return file.mimeType?.split("/")[1]?.toUpperCase() ?? "File"
}
