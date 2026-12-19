import "server-only"

import { apiRequestAsUser } from "@/features/auth/server/authorized-request"

import type { UserSettings } from "../types"

// Response body of the FastAPI /api/users/me/settings endpoints.
type SettingsDto = {
  dedup_enabled: boolean
  updated_at: string | null
}

function toSettings(dto: SettingsDto): UserSettings {
  return { dedupEnabled: dto.dedup_enabled, updatedAt: dto.updated_at }
}

const ACCOUNT_PATH = "/api/users/me"
const SETTINGS_PATH = `${ACCOUNT_PATH}/settings`

/** Typed wrappers around /api/users/me, called as the signed-in user. */
export const settingsApi = {
  /** The user's preferences; deduplication is off by default. */
  async get(): Promise<UserSettings> {
    return toSettings(await apiRequestAsUser<SettingsDto>(SETTINGS_PATH))
  },

  /** Replaces the preferences: PUT sends every field. */
  async update(
    values: Pick<UserSettings, "dedupEnabled">
  ): Promise<UserSettings> {
    const dto = await apiRequestAsUser<SettingsDto>(SETTINGS_PATH, {
      method: "PUT",
      body: { dedup_enabled: values.dedupEnabled },
    })
    return toSettings(dto)
  },

  /**
   * Deletes the account: the buckets the user owns are removed with their files, the
   * user leaves the other shared buckets and every session is revoked.
   */
  async deleteAccount(): Promise<void> {
    await apiRequestAsUser<void>(ACCOUNT_PATH, { method: "DELETE" })
  },
}
