/** The signed-in user's preferences. */
export type UserSettings = {
  /** On: an upload with the same content as one of the user's files reuses its stored copy. */
  dedupEnabled: boolean
  /** null while the defaults were never changed. */
  updatedAt: string | null
}
