import { useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { format } from 'date-fns'
import { Link } from 'react-router-dom'
import { useFinanceStore } from '@/data/store/finance-store'
import { FinancialSummary } from '@/features/dashboard/FinancialSummary'
import { DashboardEmptyState } from '@/features/dashboard/DashboardEmptyState'
import { RecentTransactions } from '@/features/dashboard/RecentTransactions'
import { IncomeExpenseChart } from '@/features/dashboard/IncomeExpenseChart'
import { CategorySpendingChart } from '@/features/dashboard/CategorySpendingChart'
import { MonthlyTrendChart } from '@/features/dashboard/MonthlyTrendChart'
import { MonthlyStatistics } from '@/features/dashboard/MonthlyStatistics'
import { BudgetHighlights } from '@/features/dashboard/BudgetHighlights'
import { GoalHighlights } from '@/features/dashboard/GoalHighlights'
import { Button } from '@/shared/components/FormField'
import { PageHeader } from '@/shared/components/PageHeader'

export function DashboardPage() {
  const data = useFinanceStore((state) => state.data)
  const [month, setMonth] = useState(format(new Date(), 'yyyy-MM'))
  const name = data.preferences.profile.displayName?.split(' ')[0]

  return (
    <>
      <PageHeader
        eyebrow={format(new Date(), 'EEEE, d MMMM')}
        title={`${name ? `Good to see you, ${name}` : 'Your money, in balance'}`}
        description="A calm place to understand where you are and what comes next."
        action={<Button asChild variant="secondary"><Link to="/transactions">View activity <ArrowRight className="size-4" /></Link></Button>}
      />
      <div className="-mt-5 mb-6 flex items-center gap-2 text-xs text-muted-foreground sm:mb-7">
        <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
        Your overview is based on locally saved activity.
      </div>
      {data.transactions.length === 0 ? (
        <DashboardEmptyState />
      ) : (
        <>
          <FinancialSummary transactions={data.transactions} preferences={data.preferences} month={month} />
          <div className="mt-5">
            <MonthlyStatistics transactions={data.transactions} currency={data.preferences.currency} month={month} onMonthChange={setMonth} />
          </div>
          <div className="mt-5 grid gap-5 xl:grid-cols-2">
            <IncomeExpenseChart transactions={data.transactions} currency={data.preferences.currency} month={month} />
            <CategorySpendingChart transactions={data.transactions} currency={data.preferences.currency} month={month} />
          </div>
          <div className="mt-5">
            <MonthlyTrendChart transactions={data.transactions} currency={data.preferences.currency} />
          </div>
        </>
      )}
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <RecentTransactions />
        <BudgetHighlights />
        <GoalHighlights />
      </div>
    </>
  )
}
