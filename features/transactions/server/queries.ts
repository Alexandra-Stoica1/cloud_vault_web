import "server-only"

import { cache } from "react"

import type { Transaction } from "../types"
import { transactionsApi } from "./transactions-api"

/** The signed-in user's payments, newest first; fetched once per request. */
export const getTransactions = cache((): Promise<Transaction[]> =>
  transactionsApi.list()
)
