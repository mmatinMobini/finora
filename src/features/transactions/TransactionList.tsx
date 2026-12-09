import { ArrowDownLeft, ArrowUpRight, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { getCategoryName } from '@/domain/categories/categories'
import { formatDateOnly } from '@/domain/finance/dates'
import { formatMinor } from '@/domain/finance/money'
import type { Currency, Transaction } from '@/domain/types'
import { FinancialStatus } from '@/shared/components/FinancialStatus'
import { Button } from '@/shared/components/FormField'

interface TransactionListProps {
  transactions: Transaction[]
  currency: Currency
  onSelect?: (transaction: Transaction) => void
  onEdit?: (transaction: Transaction) => void
  onDelete?: (transaction: Transaction) => void
  compact?: boolean
}

function TransactionActions({
  transaction,
  onEdit,
  onDelete,
}: {
  transaction: Transaction
  onEdit: (transaction: Transaction) => void
  onDelete: (transaction: Transaction) => void
}) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Button variant="ghost" className="size-9 min-h-9 px-0" aria-label={`Edit ${transaction.description}`} onClick={(event) => { event.stopPropagation(); onEdit(transaction) }}>
        <Pencil className="size-4" />
      </Button>
      <Button variant="ghost" className="size-9 min-h-9 px-0 text-negative hover:text-negative" aria-label={`Delete ${transaction.description}`} onClick={(event) => { event.stopPropagation(); onDelete(transaction) }}>
        <Trash2 className="size-4" />
      </Button>
    </div>
  )
}

export function TransactionList({
  transactions,
  currency,
  onSelect,
  onEdit,
  onDelete,
  compact = false,
}: TransactionListProps) {
  if (compact) {
    return (
      <ul className="space-y-2">
        {transactions.map((transaction) => (
          <li key={transaction.id} className="flex items-center gap-3 rounded-xl border border-border p-3">
            {onSelect ? (
              <button type="button" className="flex min-w-0 flex-1 items-center gap-3 text-left" onClick={() => onSelect(transaction)}>
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${transaction.type === 'income' ? 'bg-positive/10 text-positive' : 'bg-negative/10 text-negative'}`}>
                  {transaction.type === 'income' ? <ArrowDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{transaction.description}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{getCategoryName(transaction.categoryId)} · {formatDateOnly(transaction.date)}</span>
                </span>
                <span className={`money shrink-0 text-sm font-semibold ${transaction.type === 'income' ? 'text-positive' : 'text-foreground'}`}>
                  {transaction.type === 'income' ? '+' : '−'}{formatMinor(transaction.amountMinor, currency)}
                </span>
              </button>
            ) : (
              <div className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${transaction.type === 'income' ? 'bg-positive/10 text-positive' : 'bg-negative/10 text-negative'}`}>
                  {transaction.type === 'income' ? <ArrowDownLeft className="size-4" /> : <ArrowUpRight className="size-4" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{transaction.description}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{getCategoryName(transaction.categoryId)} · {formatDateOnly(transaction.date)}</span>
                </span>
                <span className={`money shrink-0 text-sm font-semibold ${transaction.type === 'income' ? 'text-positive' : 'text-foreground'}`}>
                  {transaction.type === 'income' ? '+' : '−'}{formatMinor(transaction.amountMinor, currency)}
                </span>
              </div>
            )}
            {onEdit && onDelete && <TransactionActions transaction={transaction} onEdit={onEdit} onDelete={onDelete} />}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th scope="col" className="pb-3 font-medium">Transaction</th>
              <th scope="col" className="pb-3 font-medium">Category</th>
              <th scope="col" className="pb-3 font-medium">Date</th>
              <th scope="col" className="pb-3 font-medium">Type</th>
              <th scope="col" className="pb-3 text-right font-medium">Amount</th>
              {(onEdit && onDelete) && <th scope="col" className="pb-3"><span className="sr-only">Actions</span></th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="group">
                <td className="py-3.5">
                  {onSelect ? (
                    <button type="button" className="text-left font-medium hover:text-primary" onClick={() => onSelect(transaction)}>{transaction.description}</button>
                  ) : (
                    <span className="font-medium">{transaction.description}</span>
                  )}
                  {transaction.note && <p className="mt-0.5 max-w-52 truncate text-xs text-muted-foreground">{transaction.note}</p>}
                </td>
                <td className="py-3.5 text-muted-foreground">{getCategoryName(transaction.categoryId)}</td>
                <td className="py-3.5 text-muted-foreground">{formatDateOnly(transaction.date)}</td>
                <td className="py-3.5"><FinancialStatus status={transaction.type} /></td>
                <td className={`money py-3.5 text-right font-semibold ${transaction.type === 'income' ? 'text-positive' : 'text-foreground'}`}>
                  {transaction.type === 'income' ? '+' : '−'}{formatMinor(transaction.amountMinor, currency)}
                </td>
                {(onEdit && onDelete) && (
                  <td className="py-2">
                    <TransactionActions transaction={transaction} onEdit={onEdit} onDelete={onDelete} />
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export function TransactionListPlaceholder() {
  return <div aria-hidden="true" className="flex items-center justify-end text-muted"><MoreHorizontal className="size-4" /></div>
}
