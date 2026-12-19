import "server-only"

import { cache } from "react"

import type { PointsActivity, PointsSummary, Reward } from "../types"
import { pointsApi } from "./points-api"

/** The signed-in user's balance and login streak; fetched once per request. */
export const getPointsSummary = cache((): Promise<PointsSummary> =>
  pointsApi.summary()
)

/** The points earned and spent, newest first; fetched once per request. */
export const getPointsHistory = cache((): Promise<PointsActivity[]> =>
  pointsApi.history()
)

/** Every reward, cheapest first; fetched once per request. */
export const getRewards = cache((): Promise<Reward[]> => pointsApi.rewards())
