import { ArrowRight, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { selectGoalProgress } from '@/domain/finance/selectors'
import { formatMinor } from '@/domain/finance/money'
import { useFinanceStore } from '@/data/store/finance-store'
import { EmptyState } from '@/shared/components/EmptyState'
import { FinancialStatus } from '@/shared/components/FinancialStatus'
import { Button } from '@/shared/components/FormField'
import { Panel } from '@/shared/components/Panel'
import { SectionHeading } from '@/shared/components/PageHeader'

export function GoalHighlights() {
  const data = useFinanceStore((state) => state.data)
  const goals = selectGoalProgress(data).slice(0, 3)
  return (
    <Panel>
      <SectionHeading title="Goals in sight" description="Small steps add up over time" action={<Button asChild variant="ghost" className="min-h-8 px-2 text-xs"><Link to="/goals">All goals <ArrowRight className="size-3.5" /></Link></Button>} />
      {goals.length ? <div className="space-y-4">
        {goals.map(({ goal, status, visualPercent }) => (
          <div key={goal.id}>
            <div className="flex items-start justify-between gap-2">
              <div><p className="text-sm font-medium">{goal.name}</p><p className="mt-0.5 text-xs text-muted-foreground">{formatMinor(goal.savedMinor, data.preferences.currency)} of {formatMinor(goal.targetMinor, data.preferences.currency)}</p></div>
              <FinancialStatus status={status} />
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-surface-muted" role="progressbar" aria-label={`${goal.name} progress`} aria-valuenow={Math.round(visualPercent)} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-full bg-primary" style={{ width: `${visualPercent}%` }} />
            </div>
          </div>
        ))}
      </div> : <EmptyState compact icon={<Target className="size-5" />} title="Make room for a goal" description="Choose something meaningful and track your progress here." action={<Button asChild variant="secondary"><Link to="/goals">Create a goal</Link></Button>} />}
    </Panel>
  )
}
