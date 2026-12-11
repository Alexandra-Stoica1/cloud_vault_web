import "server-only"

import { apiRequestAsUser } from "@/features/auth/server/authorized-request"

import type { Transaction, TransactionStatus } from "../types"

// Response body of the FastAPI /api/transactions endpoint.
type TransactionDto = {
  id: string
  amount: string
  currency: string
  tier_id: string
  tier: string
  status: TransactionStatus
  created_at: string
}

function toTransaction(dto: TransactionDto): Transaction {
  return {
    id: dto.id,
    amount: dto.amount,
    currency: dto.currency,
    planId: dto.tier_id,
    planType: dto.tier,
    status: dto.status,
    createdAt: dto.created_at,
  }
}

/** Typed wrapper around /api/transactions, called as the signed-in user. */
export const transactionsApi = {
  /** The user's payments, newest first. */
  async list(): Promise<Transaction[]> {
    const dtos = await apiRequestAsUser<TransactionDto[]>("/api/transactions")
    return dtos.map(toTransaction)
  },
}
