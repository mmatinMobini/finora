import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatMonthLabel } from '@/domain/finance/dates'
import { formatCompactMinor, formatMinor } from '@/domain/finance/money'
import type { Currency, Transaction } from '@/domain/types'
import { Panel } from '@/shared/components/Panel'
import { SectionHeading } from '@/shared/components/PageHeader'

export function IncomeExpenseChart({
  transactions,
  currency,
  month,
}: {
  transactions: Transaction[]
  currency: Currency
  month: string
}) {
  const income = transactions.filter((item) => item.type === 'income' && item.date.startsWith(month)).reduce((sum, item) => sum + item.amountMinor, 0)
  const expenses = transactions.filter((item) => item.type === 'expense' && item.date.startsWith(month)).reduce((sum, item) => sum + item.amountMinor, 0)
  const monthLabel = formatMonthLabel(month)
  const data = [{ name: monthLabel, income, expenses }]
  return (
    <Panel className="min-w-0">
      <SectionHeading title="Income vs expenses" description={`Cash flow for ${monthLabel}`} />
      <div className="h-[230px] w-full" role="img" aria-label={`${monthLabel} income ${formatMinor(income, currency)} and expenses ${formatMinor(expenses, currency)}`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 4, left: -18, bottom: 0 }} barGap={12}>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 5" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} tickFormatter={(value: number) => formatCompactMinor(value, currency)} />
            <Tooltip
              cursor={{ fill: 'var(--surface-muted)' }}
              content={({ active, payload }) => active && payload?.length ? (
                <div className="chart-tooltip text-xs">
                  {payload.map((item) => <p key={`${item.name}-${item.value}`} className="py-0.5">{item.dataKey === 'income' ? 'Income' : 'Expenses'}: <strong>{formatMinor(Number(item.value), currency)}</strong></p>)}
                </div>
              ) : null}
            />
            <Bar dataKey="income" name="Income" fill="var(--chart-income)" radius={[7, 7, 0, 0]} maxBarSize={72} />
            <Bar dataKey="expenses" name="Expenses" fill="var(--chart-expense)" radius={[7, 7, 0, 0]} maxBarSize={72} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-1 flex justify-center gap-5 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-[var(--chart-income)]" />Income</span>
        <span className="flex items-center gap-1.5"><i className="size-2 rounded-full bg-[var(--chart-expense)]" />Expenses</span>
      </div>
    </Panel>
  )
}
