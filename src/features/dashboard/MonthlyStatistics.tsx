import { ArrowDownRight, ArrowUpRight, CalendarDays } from 'lucide-react'
import { format, subMonths } from 'date-fns'
import { calculateMonthlyTotals } from '@/domain/finance/calculations'
import { formatMinor } from '@/domain/finance/money'
import type { Currency, Transaction } from '@/domain/types'
import { Button, Select } from '@/shared/components/FormField'
import { Panel } from '@/shared/components/Panel'

export function MonthlyStatistics({
  transactions,
  currency,
  month,
  onMonthChange,
}: {
  transactions: Transaction[]
  currency: Currency
  month: string
  onMonthChange: (month: string) => void
}) {
  const totals = calculateMonthlyTotals(transactions, month)
  const previous = calculateMonthlyTotals(transactions, format(subMonths(new Date(`${month}-01T12:00:00`), 1), 'yyyy-MM'))
  const comparison = (current: number, prior: number) => {
    if (prior === 0) return null
    return ((current - prior) / prior) * 100
  }
  const incomeChange = comparison(totals.incomeMinor, previous.incomeMinor)
  const expenseChange = comparison(totals.expensesMinor, previous.expensesMinor)
  const optionMonths = Array.from({ length: 12 }, (_, index) =>
    format(subMonths(new Date(), index), 'yyyy-MM'),
  )
  if (!optionMonths.includes(month)) optionMonths.push(month)
  optionMonths.sort((left, right) => right.localeCompare(left))
  return (
    <Panel>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold"><CalendarDays className="size-4 text-primary" />Monthly snapshot</div>
          <p className="mt-1 text-xs text-muted-foreground">A month-by-month look at your financial flow</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" className="px-3 text-xs" onClick={() => onMonthChange(format(subMonths(new Date(`${month}-01T12:00:00`), 1), 'yyyy-MM'))} aria-label="Show previous month">Previous month</Button>
          <Select aria-label="Select statistics month" className="w-auto" value={month} onChange={(event) => onMonthChange(event.target.value)}>
            {optionMonths.map((value) => (
              <option key={value} value={value}>{format(new Date(`${value}-01T12:00:00`), 'MMMM yyyy')}</option>
            ))}
          </Select>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <SnapshotItem label="Money in" amount={formatMinor(totals.incomeMinor, currency)} change={incomeChange} positive={incomeChange !== null && incomeChange >= 0} />
        <SnapshotItem label="Money out" amount={formatMinor(totals.expensesMinor, currency)} change={expenseChange} positive={expenseChange !== null && expenseChange <= 0} />
        <SnapshotItem label="Net savings" amount={formatMinor(totals.savingsMinor, currency)} change={totals.savingsRate === null ? null : totals.savingsRate * 100} positive={totals.savingsMinor >= 0} suffix={totals.savingsRate === null ? 'Income not recorded' : `${(totals.savingsRate * 100).toFixed(1)}% savings rate`} />
      </div>
    </Panel>
  )
}

function SnapshotItem({
  label,
  amount,
  change,
  positive,
  suffix,
}: {
  label: string
  amount: string
  change: number | null
  positive?: boolean
  suffix?: string
}) {
  return (
    <div className="rounded-xl bg-surface-muted p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="money mt-1.5 text-lg font-semibold">{amount}</p>
      {suffix ? <p className="mt-1 text-xs text-muted-foreground">{suffix}</p> : change === null ? (
        <p className="mt-1 text-xs text-muted-foreground">No previous-month comparison</p>
      ) : (
        <p className={`mt-1 flex items-center gap-1 text-xs ${positive ? 'text-positive' : 'text-negative'}`}>
          {change >= 0 ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
          {Math.abs(change).toFixed(1)}% vs previous month
        </p>
      )}
    </div>
  )
}
