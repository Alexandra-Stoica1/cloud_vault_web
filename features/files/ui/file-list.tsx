import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { formatBytes, formatDate } from "@/lib/format"

import { fileIcon, fileTypeLabel } from "../labels"
import type { FileItem } from "../types"

type FileListProps = {
  files: FileItem[]
}

/** The files of the open folder; less important columns hide on small screens. */
export function FileList({ files }: FileListProps) {
  return (
    <Table>
      <TableHeader className="bg-muted">
        <TableRow>
          <TableHead className="px-4">Name</TableHead>
          <TableHead className="hidden sm:table-cell">Size</TableHead>
          <TableHead className="hidden md:table-cell">Type</TableHead>
          <TableHead className="hidden lg:table-cell">Uploaded</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {files.map((file) => {
          const Icon = fileIcon(file.mimeType)
          return (
            <TableRow key={file.id}>
              <TableCell className="px-4 py-3">
                <span className="flex items-center gap-3 font-medium">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="max-w-40 min-w-0 truncate sm:max-w-sm">
                    {file.filename}
                  </span>
                </span>
              </TableCell>
              <TableCell className="hidden sm:table-cell">
                {formatBytes(file.sizeBytes)}
              </TableCell>
              <TableCell className="hidden text-muted-foreground md:table-cell">
                {fileTypeLabel(file)}
              </TableCell>
              <TableCell className="hidden text-muted-foreground lg:table-cell">
                {formatDate(file.createdAt)}
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
