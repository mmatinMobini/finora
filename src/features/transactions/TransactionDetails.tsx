import * as Dialog from '@radix-ui/react-dialog'
import { ArrowDownLeft, ArrowUpRight, Pencil, X } from 'lucide-react'
import { getCategoryName } from '@/domain/categories/categories'
import { formatDateOnly } from '@/domain/finance/dates'
import { formatMinor } from '@/domain/finance/money'
import type { Currency, Transaction } from '@/domain/types'
import { Button } from '@/shared/components/FormField'
import { FinancialStatus } from '@/shared/components/FinancialStatus'

export function TransactionDetails({
  transaction,
  currency,
  onClose,
  onEdit,
}: {
  transaction: Transaction | null
  currency: Currency
  onClose: () => void
  onEdit: (transaction: Transaction) => void
}) {
  return (
    <Dialog.Root open={!!transaction} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-surface p-6 shadow-2xl focus:outline-none">
          {transaction && (
            <>
              <div className="flex items-start justify-between">
                <div className={`grid size-11 place-items-center rounded-xl ${transaction.type === 'income' ? 'bg-positive/10 text-positive' : 'bg-negative/10 text-negative'}`}>
                  {transaction.type === 'income' ? <ArrowDownLeft className="size-5" /> : <ArrowUpRight className="size-5" />}
                </div>
                <Dialog.Close aria-label="Close details" className="rounded-lg p-2 text-muted-foreground hover:bg-surface-muted"><X className="size-4" /></Dialog.Close>
              </div>
              <Dialog.Title className="mt-5 text-lg font-semibold">{transaction.description}</Dialog.Title>
              <Dialog.Description className="sr-only">Transaction details</Dialog.Description>
              <p className={`money mt-2 text-3xl font-semibold ${transaction.type === 'income' ? 'text-positive' : 'text-foreground'}`}>
                {transaction.type === 'income' ? '+' : '−'}{formatMinor(transaction.amountMinor, currency)}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <FinancialStatus status={transaction.type} />
                <span className="rounded-full bg-surface-muted px-3 py-1 text-xs text-muted-foreground">{getCategoryName(transaction.categoryId)}</span>
              </div>
              <dl className="mt-6 divide-y divide-border rounded-xl border border-border px-4">
                <div className="flex justify-between py-3 text-sm"><dt className="text-muted-foreground">Date</dt><dd>{formatDateOnly(transaction.date)}</dd></div>
                {transaction.note && <div className="flex justify-between gap-4 py-3 text-sm"><dt className="shrink-0 text-muted-foreground">Note</dt><dd className="text-right">{transaction.note}</dd></div>}
                <div className="flex justify-between py-3 text-sm"><dt className="text-muted-foreground">Recurring</dt><dd>{transaction.isRecurring ? 'Yes' : 'No'}</dd></div>
              </dl>
              <Button variant="secondary" className="mt-5 w-full" onClick={() => onEdit(transaction)}>
                <Pencil className="size-4" /> Edit transaction
              </Button>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
