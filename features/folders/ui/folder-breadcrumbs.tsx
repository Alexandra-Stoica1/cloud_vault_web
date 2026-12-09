import { ChevronRight } from "lucide-react"

import type { Folder } from "../types"
import { FolderLink } from "./folder-link"

type Crumb = { id: string | null; name: string }

type FolderBreadcrumbsProps = {
  bucket: { id: string; name: string }
  /** The open folder and its parents; empty at the bucket root. */
  path: Folder[]
}

/** "Bucket > Folder > Subfolder"; every level except the open one is a link. */
export function FolderBreadcrumbs({ bucket, path }: FolderBreadcrumbsProps) {
  const crumbs: Crumb[] = [
    { id: null, name: bucket.name },
    ...path.map(({ id, name }) => ({ id, name })),
  ]

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        {crumbs.map(({ id, name }, index) => (
          <li key={id ?? "root"} className="flex min-w-0 items-center gap-1">
            {index > 0 && (
              <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
            )}
            {index === crumbs.length - 1 ? (
              <span
                aria-current="page"
                className="max-w-48 truncate font-medium text-foreground"
              >
                {name}
              </span>
            ) : (
              <FolderLink
                bucketId={bucket.id}
                folderId={id}
                className="max-w-48 truncate rounded outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {name}
              </FolderLink>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
