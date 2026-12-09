import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Plus, WalletCards, X } from 'lucide-react'
import { toast } from 'sonner'
import { useFinanceStore } from '@/data/store/finance-store'
import { selectBudgetProgress } from '@/domain/finance/selectors'
import { BudgetForm, type BudgetFormValues } from '@/features/budgets/BudgetForm'
import { BudgetProgressCard } from '@/features/budgets/BudgetProgressCard'
import { EmptyState } from '@/shared/components/EmptyState'
import { FeedbackState } from '@/shared/components/FeedbackState'
import { Button } from '@/shared/components/FormField'
import { PageHeader } from '@/shared/components/PageHeader'

export function BudgetsPage() {
  const data = useFinanceStore((state) => state.data)
  const createBudget = useFinanceStore((state) => state.createBudget)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function submit(values: BudgetFormValues) {
    setError(null)
    const result = createBudget(values)
    if (!result.ok) {
      setError(result.error)
      toast.error(result.error)
      return
    }
    setOpen(false)
  }

  const progress = selectBudgetProgress(data)
  return (
    <>
      <PageHeader eyebrow="Plan with intention" title="Budgets" description="Set a gentle boundary for the categories that matter to you." action={<Button onClick={() => setOpen(true)}><Plus className="size-4" />Create budget</Button>} />
      {error && <div className="mb-4"><FeedbackState kind="error">{error}</FeedbackState></div>}
      {progress.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{progress.map((item) => <BudgetProgressCard key={item.budget.id} progress={item} currency={data.preferences.currency} />)}</div>
      ) : (
        <div className="rounded-2xl border border-border bg-surface">
          <EmptyState icon={<WalletCards className="size-5" />} title="Give your spending a little structure" description="Create a category budget to see what is spent, what remains, and when you are approaching your limit." action={<Button onClick={() => setOpen(true)}><Plus className="size-4" />Create your first budget</Button>} />
        </div>
      )}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px]" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-surface p-5 shadow-2xl focus:outline-none sm:p-6">
            <div className="mb-5 flex items-start justify-between">
              <div><Dialog.Title className="text-lg font-semibold">Create a budget</Dialog.Title><Dialog.Description className="mt-1 text-sm text-muted-foreground">Choose a category and spending limit.</Dialog.Description></div>
              <Dialog.Close aria-label="Close budget form" className="rounded-lg p-2 text-muted-foreground hover:bg-surface-muted"><X className="size-4" /></Dialog.Close>
            </div>
            <BudgetForm onCancel={() => setOpen(false)} onSubmit={submit} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
