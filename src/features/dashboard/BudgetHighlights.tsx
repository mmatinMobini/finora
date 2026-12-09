import { ArrowRight, WalletCards } from 'lucide-react'
import { Link } from 'react-router-dom'
import { selectBudgetProgress } from '@/domain/finance/selectors'
import { formatMinor } from '@/domain/finance/money'
import { useFinanceStore } from '@/data/store/finance-store'
import { EmptyState } from '@/shared/components/EmptyState'
import { FinancialStatus } from '@/shared/components/FinancialStatus'
import { Button } from '@/shared/components/FormField'
import { Panel } from '@/shared/components/Panel'
import { SectionHeading } from '@/shared/components/PageHeader'
import { getCategoryName } from '@/domain/categories/categories'

export function BudgetHighlights() {
  const data = useFinanceStore((state) => state.data)
  const progress = selectBudgetProgress(data).slice(0, 3)
  return (
    <Panel>
      <SectionHeading title="Budget check-in" description="Keep an eye on the categories you planned" action={<Button asChild variant="ghost" className="min-h-8 px-2 text-xs"><Link to="/budgets">All budgets <ArrowRight className="size-3.5" /></Link></Button>} />
      {progress.length ? <div className="space-y-4">
        {progress.map((item) => (
          <div key={item.budget.id}>
            <div className="flex items-center justify-between gap-2">
              <div><p className="text-sm font-medium">{getCategoryName(item.budget.categoryId)}</p><p className="mt-0.5 text-xs text-muted-foreground">{formatMinor(item.spentMinor, data.preferences.currency)} of {formatMinor(item.budget.limitMinor, data.preferences.currency)}</p></div>
              <FinancialStatus status={item.status} />
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-surface-muted" role="progressbar" aria-label={`${getCategoryName(item.budget.categoryId)} budget used`} aria-valuenow={Math.round(item.visualPercent)} aria-valuemin={0} aria-valuemax={100}>
              <div className={`h-full rounded-full ${item.status === 'exceeded' ? 'bg-negative' : 'bg-primary'}`} style={{ width: `${item.visualPercent}%` }} />
            </div>
          </div>
        ))}
      </div> : <EmptyState compact icon={<WalletCards className="size-5" />} title="No budgets set" description="Create a category limit to see your spending progress here." action={<Button asChild variant="secondary"><Link to="/budgets">Create a budget</Link></Button>} />}
    </Panel>
  )
}
