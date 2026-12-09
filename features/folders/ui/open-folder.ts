"use client"

import { useSearchParams } from "next/navigation"
import { useMemo } from "react"

import { FOLDER_PARAM, routes } from "@/lib/routes"

import { folderPath } from "../tree"
import type { Folder } from "../types"

/**
 * The open folder and its parents, read from the URL (?folder=<id>); empty at the
 * bucket root. An unknown id (e.g. a deleted folder) also gives the bucket root.
 */
export function useFolderPath(folders: Folder[]): Folder[] {
  const folderId = useSearchParams().get(FOLDER_PARAM)
  return useMemo(() => folderPath(folders, folderId), [folders, folderId])
}

/**
 * Opens a folder by changing only the URL. The bucket's folders are already loaded,
 * so no request is made; Next.js keeps useSearchParams in sync with history.pushState.
 */
export function openFolder(
  bucketId: string,
  folderId: string | null,
  { replace = false }: { replace?: boolean } = {}
) {
  const url = routes.bucket(bucketId, folderId)
  if (replace) window.history.replaceState(null, "", url)
  else window.history.pushState(null, "", url)
}
