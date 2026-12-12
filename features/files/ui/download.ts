"use client"

import { getDownloadLinkAction } from "../actions"

/**
 * Downloads the file under its name: the link answers with "Content-Disposition:
 * attachment", so the browser saves it and the page stays open.
 */
export async function downloadFile(
  fileId: string
): Promise<{ message?: string }> {
  const result = await getDownloadLinkAction(fileId, false)
  if (!result.link) return { message: result.message }
  window.location.assign(result.link.url)
  return {}
}
