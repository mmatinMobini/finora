import { formatDateOnly } from '@/domain/finance/dates'
import { formatMinor } from '@/domain/finance/money'
import type { Currency, GoalProgress } from '@/domain/types'
import { FinancialStatus } from '@/shared/components/FinancialStatus'
import { Button } from '@/shared/components/FormField'
import { Panel } from '@/shared/components/Panel'

export function GoalProgressCard({
  progress,
  currency,
  onEdit,
}: {
  progress: GoalProgress
  currency: Currency
  onEdit: () => void
}) {
  const { goal, status, percentComplete, visualPercent } = progress
  return (
    <Panel>
      <div className="flex items-start justify-between gap-3">
        <div><p className="font-semibold">{goal.name}</p><p className="mt-1 text-xs text-muted-foreground">Target {formatDateOnly(goal.targetDate)}</p></div>
        <FinancialStatus status={status} />
      </div>
      <div className="mt-6 flex items-end justify-between gap-2">
        <div><p className="text-xs text-muted-foreground">Saved so far</p><p className="money mt-1 text-xl font-semibold">{formatMinor(goal.savedMinor, currency)}</p></div>
        <p className="text-right text-xs text-muted-foreground"><span className="money font-medium text-foreground">{formatMinor(goal.targetMinor, currency)}</span><span className="mt-1 block">target</span></p>
      </div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-surface-muted" role="progressbar" aria-label={`${goal.name} progress`} aria-valuenow={Math.round(visualPercent)} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-primary" style={{ width: `${visualPercent}%` }} />
      </div>
      <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground"><span>{percentComplete.toFixed(0)}% complete</span><Button variant="ghost" className="min-h-8 px-2 text-xs" onClick={onEdit}>Update progress</Button></div>
    </Panel>
  )
}
