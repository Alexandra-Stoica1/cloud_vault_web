import { ReceiptText } from "lucide-react"

import { EmptyState } from "@/components/empty-state"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { planName } from "@/features/plans/labels"
import { formatDate, formatMoney } from "@/lib/format"

import type { Transaction, TransactionStatus } from "../types"

const STATUS_BADGES: Record<
  TransactionStatus,
  { label: string; variant: "secondary" | "outline" | "destructive" }
> = {
  confirmed: { label: "Paid", variant: "secondary" },
  pending: { label: "Pending", variant: "outline" },
  failed: { label: "Failed", variant: "destructive" },
  refunded: { label: "Refunded", variant: "outline" },
}

function StatusBadge({ status }: { status: TransactionStatus }) {
  const { label, variant } = STATUS_BADGES[status]
  return <Badge variant={variant}>{label}</Badge>
}

/** The user's payments, newest first. */
export function TransactionsTable({
  transactions,
}: {
  transactions: Transaction[]
}) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-lg border bg-card">
        <EmptyState
          icon={<ReceiptText aria-hidden="true" />}
          title="No payments yet"
          description="Payments for paid plans will appear here."
        />
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead className="px-4">Date</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="px-4 py-3 text-muted-foreground">
                {formatDate(transaction.createdAt)}
              </TableCell>
              <TableCell className="font-medium">
                {planName(transaction.planType)}
              </TableCell>
              <TableCell>
                {formatMoney(transaction.amount, transaction.currency)}
              </TableCell>
              <TableCell>
                <StatusBadge status={transaction.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
