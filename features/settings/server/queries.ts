import "server-only"

import { cache } from "react"

import type { UserSettings } from "../types"
import { settingsApi } from "./settings-api"

/** The signed-in user's preferences; fetched once per request. */
export const getSettings = cache((): Promise<UserSettings> => settingsApi.get())
