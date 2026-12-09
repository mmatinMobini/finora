import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useFinanceStore } from '@/data/store/finance-store'
import type { Transaction } from '@/domain/types'
import { FeedbackState } from '@/shared/components/FeedbackState'
import { TransactionForm, type TransactionFormValues } from '@/features/transactions/TransactionForm'

interface TransactionEditorProps {
  open: boolean
  transaction?: Transaction
  onOpenChange: (open: boolean) => void
}

export function TransactionEditor({ open, transaction, onOpenChange }: TransactionEditorProps) {
  const createTransaction = useFinanceStore((state) => state.createTransaction)
  const updateTransaction = useFinanceStore((state) => state.updateTransaction)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  function submit(values: TransactionFormValues) {
    setSubmitting(true)
    setError(null)
    const result = transaction
      ? updateTransaction(transaction.id, values)
      : createTransaction(values)
    setSubmitting(false)
    if (!result.ok) {
      setError(result.error)
      return
    }
    onOpenChange(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-surface p-5 shadow-2xl focus:outline-none sm:p-6">
          <div className="mb-5 flex items-start justify-between">
            <div>
              <Dialog.Title className="text-lg font-semibold">{transaction ? 'Edit transaction' : 'Add transaction'}</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                Keep your financial picture up to date.
              </Dialog.Description>
            </div>
            <Dialog.Close className="rounded-lg p-2 text-muted-foreground hover:bg-surface-muted" aria-label="Close transaction form">
              <X className="size-4" />
            </Dialog.Close>
          </div>
          {error && <div className="mb-4"><FeedbackState kind="error">{error}</FeedbackState></div>}
          <TransactionForm
            key={transaction?.id ?? 'new'}
            transaction={transaction}
            submitting={submitting}
            onCancel={() => onOpenChange(false)}
            onSubmit={submit}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
