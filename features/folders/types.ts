export type Folder = {
  id: string
  bucketId: string
  /** null for a folder at the bucket root. */
  parentId: string | null
  name: string
  /** null when the creator's account was deleted. */
  createdBy: string | null
  createdAt: string
}

/** Body of the create and update requests; the API always takes both fields. */
export type FolderInput = {
  name: string
  /** null = the bucket root. */
  parentId: string | null
}
