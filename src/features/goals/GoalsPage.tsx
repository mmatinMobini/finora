import { useState } from 'react'
import { Plus, Target } from 'lucide-react'
import { selectGoalProgress } from '@/domain/finance/selectors'
import { useFinanceStore } from '@/data/store/finance-store'
import { GoalEditor } from '@/features/goals/GoalEditor'
import { GoalProgressCard } from '@/features/goals/GoalProgressCard'
import { EmptyState } from '@/shared/components/EmptyState'
import { Button } from '@/shared/components/FormField'
import { PageHeader } from '@/shared/components/PageHeader'
import type { FinancialGoal } from '@/domain/types'

export function GoalsPage() {
  const data = useFinanceStore((state) => state.data)
  const progress = selectGoalProgress(data)
  const [open, setOpen] = useState(false)
  const [goal, setGoal] = useState<FinancialGoal>()
  function createGoal() {
    setGoal(undefined)
    setOpen(true)
  }
  return (
    <>
      <PageHeader eyebrow="Keep moving forward" title="Goals" description="Give the things you care about a place in your financial plan." action={<Button onClick={createGoal}><Plus className="size-4" />Create goal</Button>} />
      {progress.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{progress.map((item) => <GoalProgressCard key={item.goal.id} progress={item} currency={data.preferences.currency} onEdit={() => { setGoal(item.goal); setOpen(true) }} />)}</div>
      ) : (
        <div className="rounded-2xl border border-border bg-surface">
          <EmptyState icon={<Target className="size-5" />} title="Make space for something meaningful" description="Create a goal and track progress toward the future you have in mind." action={<Button onClick={createGoal}><Plus className="size-4" />Create your first goal</Button>} />
        </div>
      )}
      <GoalEditor open={open} goal={goal} onOpenChange={(value) => { setOpen(value); if (!value) setGoal(undefined) }} />
    </>
  )
}
