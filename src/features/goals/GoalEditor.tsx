import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { toast } from 'sonner'
import { useFinanceStore } from '@/data/store/finance-store'
import type { FinancialGoal } from '@/domain/types'
import { FeedbackState } from '@/shared/components/FeedbackState'
import { GoalForm, type GoalFormValues } from '@/features/goals/GoalForm'

export function GoalEditor({
  open,
  goal,
  onOpenChange,
}: {
  open: boolean
  goal?: FinancialGoal
  onOpenChange: (open: boolean) => void
}) {
  const createGoal = useFinanceStore((state) => state.createGoal)
  const updateGoal = useFinanceStore((state) => state.updateGoal)
  const [error, setError] = useState<string | null>(null)
  function submit(values: GoalFormValues) {
    const result = goal
      ? updateGoal(goal.id, { ...values, saved: values.saved ?? '0' })
      : createGoal(values)
    if (!result.ok) {
      setError(result.error)
      toast.error(result.error)
      return
    }
    setError(null)
    onOpenChange(false)
  }
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-surface p-5 shadow-2xl focus:outline-none sm:p-6">
          <div className="mb-5 flex items-start justify-between">
            <div><Dialog.Title className="text-lg font-semibold">{goal ? 'Update your goal' : 'Create a goal'}</Dialog.Title><Dialog.Description className="mt-1 text-sm text-muted-foreground">Keep your next milestone in sight.</Dialog.Description></div>
            <Dialog.Close aria-label="Close goal form" className="rounded-lg p-2 text-muted-foreground hover:bg-surface-muted"><X className="size-4" /></Dialog.Close>
          </div>
          {error && <div className="mb-4"><FeedbackState kind="error">{error}</FeedbackState></div>}
          <GoalForm key={goal?.id ?? 'new-goal'} goal={goal} onCancel={() => onOpenChange(false)} onSubmit={submit} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
