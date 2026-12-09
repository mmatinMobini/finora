import { getCategoryName } from '@/domain/categories/categories'
import { formatMinor } from '@/domain/finance/money'
import type { BudgetProgress, Currency } from '@/domain/types'
import { FinancialStatus } from '@/shared/components/FinancialStatus'
import { Panel } from '@/shared/components/Panel'

export function BudgetProgressCard({
  progress,
  currency,
}: {
  progress: BudgetProgress
  currency: Currency
}) {
  const { budget, spentMinor, remainingMinor, percentUsed, visualPercent, status } = progress
  return (
    <Panel>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold">{getCategoryName(budget.categoryId)}</p>
          <p className="mt-1 text-xs capitalize text-muted-foreground">{budget.period} budget</p>
        </div>
        <FinancialStatus status={status} />
      </div>
      <div className="mt-6 flex items-end justify-between gap-2">
        <div>
          <p className="text-xs text-muted-foreground">Spent this period</p>
          <p className="money mt-1 text-xl font-semibold">{formatMinor(spentMinor, currency)}</p>
        </div>
        <p className="text-right text-xs text-muted-foreground">
          <span className={remainingMinor < 0 ? 'font-medium text-negative' : 'font-medium text-foreground'}>{formatMinor(remainingMinor, currency)}</span>
          <span className="mt-1 block">{remainingMinor < 0 ? 'over limit' : 'remaining'}</span>
        </p>
      </div>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-surface-muted" role="progressbar" aria-label={`${getCategoryName(budget.categoryId)} budget used`} aria-valuenow={Math.round(visualPercent)} aria-valuemin={0} aria-valuemax={100}>
        <div className={`h-full rounded-full ${status === 'exceeded' ? 'bg-negative' : status === 'at-limit' ? 'bg-warning' : 'bg-primary'}`} style={{ width: `${visualPercent}%` }} />
      </div>
      <p className="mt-2 text-right text-xs text-muted-foreground">{percentUsed.toFixed(0)}% of {formatMinor(budget.limitMinor, currency)}</p>
    </Panel>
  )
}
