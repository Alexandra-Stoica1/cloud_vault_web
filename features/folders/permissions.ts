import type { Folder } from "./types"

/** The signed-in user, as seen by the folders of one bucket. */
export type FolderViewer = {
  userId: string
  isBucketOwner: boolean
}

/** Same rule as the API: the bucket owner or the folder's creator can change it. */
export function canManageFolder(
  folder: Pick<Folder, "createdBy">,
  viewer: FolderViewer
) {
  return viewer.isBucketOwner || folder.createdBy === viewer.userId
}
