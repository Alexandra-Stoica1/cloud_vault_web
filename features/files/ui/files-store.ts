"use client"

import { useEffect, useSyncExternalStore } from "react"

import { FOLDER_PARAM, routes } from "@/lib/routes"

import type { FileItem } from "../types"

/** The files of one folder as the bucket page sees them. */
export type FolderFiles = {
  /** null until the first load finishes. */
  files: FileItem[] | null
  loading: boolean
  error: string | null
  /** Changed by an upload, rename, move or delete: loaded again when shown. */
  stale: boolean
}

const LOAD_FAILED = "The files could not be loaded. Please try again."

// One entry per bucket folder, shared by every component on the page, so a change made
// in a dialog (e.g. an upload) refreshes the list without passing callbacks around.
const entries = new Map<string, FolderFiles>()
const listeners = new Set<() => void>()

const keyOf = (bucketId: string, folderId: string | null) =>
  `${bucketId}/${folderId ?? ""}`

function setEntry(key: string, entry: FolderFiles) {
  entries.set(key, entry)
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

async function load(bucketId: string, folderId: string | null) {
  const key = keyOf(bucketId, folderId)
  const previous = entries.get(key)
  if (previous?.loading) return
  // The old list stays visible while the new one loads.
  setEntry(key, {
    files: previous?.files ?? null,
    loading: true,
    error: null,
    stale: false,
  })

  const url = new URL(
    `${routes.bucket(bucketId)}/files`,
    window.location.origin
  )
  if (folderId) url.searchParams.set(FOLDER_PARAM, folderId)
  try {
    const response = await fetch(url, { cache: "no-store" })
    // The session was rejected: the route sent the request on to the login page.
    if (response.redirected) {
      window.location.assign(response.url)
      return
    }
    const body = await response.json()
    if (!response.ok) throw new Error(body?.message ?? LOAD_FAILED)
    setEntry(key, { files: body, loading: false, error: null, stale: false })
  } catch (error) {
    setEntry(key, {
      files: previous?.files ?? null,
      loading: false,
      error:
        error instanceof Error && error.message ? error.message : LOAD_FAILED,
      stale: false,
    })
  }
}

/**
 * Marks the files of a bucket as changed; the folders on screen load them again.
 * Call it after an upload, rename, move or delete.
 */
export function invalidateFiles(bucketId: string) {
  for (const [key, entry] of entries) {
    if (key.startsWith(`${bucketId}/`)) {
      entries.set(key, { ...entry, stale: true })
    }
  }
  listeners.forEach((listener) => listener())
}

/** The files of the open folder, loaded once and kept while the user moves around. */
export function useFolderFiles(bucketId: string, folderId: string | null) {
  const key = keyOf(bucketId, folderId)
  const entry = useSyncExternalStore(
    subscribe,
    () => entries.get(key),
    () => undefined
  )

  useEffect(() => {
    if (!entry || entry.stale) void load(bucketId, folderId)
  }, [entry, bucketId, folderId])

  return {
    files: entry?.files ?? null,
    loading: entry?.loading ?? true,
    error: entry?.error ?? null,
    retry: () => void load(bucketId, folderId),
  }
}
