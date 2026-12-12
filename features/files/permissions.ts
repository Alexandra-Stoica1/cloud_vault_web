import type { FolderViewer } from "@/features/folders/permissions"

import type { FileItem } from "./types"

/** Same rule as the API: the bucket owner or the uploader can rename, move or delete it. */
export function canManageFile(
  file: Pick<FileItem, "uploaderId">,
  viewer: FolderViewer
) {
  return viewer.isBucketOwner || file.uploaderId === viewer.userId
}
