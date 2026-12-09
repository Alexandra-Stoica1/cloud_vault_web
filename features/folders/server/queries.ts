import "server-only"

import { notFound } from "next/navigation"
import { cache } from "react"

import { isApiError } from "@/lib/api/errors"

import type { Folder } from "../types"
import { foldersApi } from "./folders-api"

/**
 * The folders of a bucket, fetched once per request. As with getBucket, a bucket that
 * does not exist or is not visible (404) or a malformed id (422) shows the not-found page.
 */
export const getFolders = cache(async (bucketId: string): Promise<Folder[]> => {
  try {
    return await foldersApi.list(bucketId)
  } catch (error) {
    if (isApiError(error, 404) || isApiError(error, 422)) notFound()
    throw error
  }
})
