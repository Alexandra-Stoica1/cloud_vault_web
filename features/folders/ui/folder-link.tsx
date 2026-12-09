"use client"

import type { ComponentProps, MouseEvent } from "react"

import { routes } from "@/lib/routes"

import { openFolder } from "./open-folder"

type FolderLinkProps = Omit<ComponentProps<"a">, "href"> & {
  bucketId: string
  /** null = the bucket root. */
  folderId: string | null
}

/**
 * A link to a folder of the bucket page. A plain click only changes the URL (the
 * folders are already loaded); Ctrl/Cmd/Shift/middle click still open a new tab.
 */
export function FolderLink({
  bucketId,
  folderId,
  onClick,
  ...props
}: FolderLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }
    event.preventDefault()
    openFolder(bucketId, folderId)
  }

  return (
    <a
      href={routes.bucket(bucketId, folderId)}
      onClick={handleClick}
      {...props}
    />
  )
}
