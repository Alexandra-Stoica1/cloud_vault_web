export type TransactionStatus = "pending" | "confirmed" | "failed" | "refunded"

/** A payment for a plan. */
export type Transaction = {
  id: string
  /** As text, e.g. "15.00", to avoid rounding. */
  amount: string
  /** ISO 4217, e.g. "RON". */
  currency: string
  planId: string
  /** The plan bought, e.g. "standard". */
  planType: string
  status: TransactionStatus
  createdAt: string
}
