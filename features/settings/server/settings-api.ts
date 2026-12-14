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

const SETTINGS_PATH = "/api/users/me/settings"

/** Typed wrappers around /api/users/me/settings, called as the signed-in user. */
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
}
