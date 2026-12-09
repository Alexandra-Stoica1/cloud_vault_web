import type { Bucket } from "./types"

/** "You" for the signed-in owner, otherwise the owner's username. */
export function ownerLabel(
  bucket: Pick<Bucket, "owner">,
  currentUserId: string
) {
  return bucket.owner.id === currentUserId ? "You" : bucket.owner.username
}

/** "Only you" for a personal bucket, otherwise e.g. "3 members". */
export function membersLabel(bucket: Pick<Bucket, "isShared" | "memberCount">) {
  if (!bucket.isShared) return "Only you"
  return `${bucket.memberCount} ${bucket.memberCount === 1 ? "member" : "members"}`
}
