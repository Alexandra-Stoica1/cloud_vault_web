import "server-only"

import { cache } from "react"

import type { CurrentPlan, Plan } from "../types"
import { plansApi } from "./plans-api"

/** Every plan, cheapest first; fetched once per request. */
export const getPlans = cache((): Promise<Plan[]> => plansApi.list())

/** The signed-in user's plan and usage; fetched once per request. */
export const getCurrentPlan = cache((): Promise<CurrentPlan> =>
  plansApi.current()
)
