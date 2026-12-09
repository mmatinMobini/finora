import { ArrowDownLeft, ArrowUpRight, PiggyBank, Wallet } from 'lucide-react'
import { calculateBalance, calculateMonthlyTotals } from '@/domain/finance/calculations'
import { formatMonthLabel } from '@/domain/finance/dates'
import { formatMinor } from '@/domain/finance/money'
import type { AppPreferences, Transaction } from '@/domain/types'
import { StatCard } from '@/shared/components/Panel'

export function FinancialSummary({
  transactions,
  preferences,
  month,
}: {
  transactions: Transaction[]
  preferences: AppPreferences
  month: string
}) {
  const totals = calculateMonthlyTotals(transactions, month)
  const balance = calculateBalance(transactions)
  const monthLabel = formatMonthLabel(month)
  return (
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      <StatCard label="Total balance" value={formatMinor(balance, preferences.currency)} caption="Across all recorded activity" icon={<Wallet className="size-[18px]" />} />
      <StatCard label="Income" value={formatMinor(totals.incomeMinor, preferences.currency)} caption={monthLabel} tone="positive" icon={<ArrowDownLeft className="size-[18px]" />} />
      <StatCard label="Expenses" value={formatMinor(totals.expensesMinor, preferences.currency)} caption={monthLabel} tone="negative" icon={<ArrowUpRight className="size-[18px]" />} />
      <StatCard
        label="Net savings"
        value={formatMinor(totals.savingsMinor, preferences.currency)}
        caption={totals.savingsRate === null ? `Savings rate unavailable · ${monthLabel}` : `${(totals.savingsRate * 100).toFixed(1)}% savings rate · ${monthLabel}`}
        tone={totals.savingsMinor >= 0 ? 'positive' : 'negative'}
        icon={<PiggyBank className="size-[18px]" />}
      />
    </div>
  )
}
