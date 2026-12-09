import type { Folder } from "./types"

// The API returns the folders of a bucket as a flat list where each folder points to its
// parent. These helpers build the tree views from it, on the server and in the dialogs.

/** The direct subfolders of a folder (null = the bucket root), in the API's name order. */
export function childFolders(
  folders: Folder[],
  parentId: string | null
): Folder[] {
  return folders.filter((folder) => folder.parentId === parentId)
}

/**
 * The folder and its parents from the top level down, e.g. for the breadcrumbs.
 * Empty for the bucket root and for an id that is not in the list.
 */
export function folderPath(
  folders: Folder[],
  folderId: string | null
): Folder[] {
  const byId = new Map(folders.map((folder) => [folder.id, folder]))
  const path: Folder[] = []
  let current = folderId ? byId.get(folderId) : undefined
  while (current) {
    path.unshift(current)
    current = current.parentId ? byId.get(current.parentId) : undefined
  }
  return path
}

/** The ids of the folder and of every folder below it. */
export function subtreeIds(folders: Folder[], folderId: string): Set<string> {
  const ids = new Set<string>()
  const pending = [folderId]
  for (let id = pending.pop(); id !== undefined; id = pending.pop()) {
    ids.add(id)
    for (const child of childFolders(folders, id)) pending.push(child.id)
  }
  return ids
}

export type FolderOption = {
  id: string
  /** The full path, e.g. "Projects / 2026 / Invoices". */
  label: string
}

/**
 * The folders another folder can move into, sorted by path: all of them except the
 * folder itself and its subfolders, which would create a cycle.
 */
export function moveTargets(folders: Folder[], folder: Folder): FolderOption[] {
  const excluded = subtreeIds(folders, folder.id)
  return folders
    .filter((candidate) => !excluded.has(candidate.id))
    .map((candidate) => ({
      id: candidate.id,
      label: folderPath(folders, candidate.id)
        .map(({ name }) => name)
        .join(" / "),
    }))
    .sort((a, b) => a.label.localeCompare(b.label))
}
