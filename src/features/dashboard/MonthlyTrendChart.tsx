import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { format, subMonths } from 'date-fns'
import { calculateMonthlyTotals } from '@/domain/finance/calculations'
import { formatCompactMinor, formatMinor } from '@/domain/finance/money'
import type { Currency, Transaction } from '@/domain/types'
import { Panel } from '@/shared/components/Panel'
import { SectionHeading } from '@/shared/components/PageHeader'

export function MonthlyTrendChart({ transactions, currency }: { transactions: Transaction[]; currency: Currency }) {
  const now = new Date()
  const months = Array.from({ length: 6 }, (_, index) => subMonths(now, 5 - index))
  const data = months.map((date) => {
    const key = format(date, 'yyyy-MM')
    const totals = calculateMonthlyTotals(transactions, key)
    return { month: format(date, 'MMM'), income: totals.incomeMinor, expenses: totals.expensesMinor, key }
  })
  return (
    <Panel className="min-w-0">
      <SectionHeading title="Monthly rhythm" description="Income and spending over the last six months" />
      <div className="h-[230px] w-full" role="img" aria-label="Six month income and expense trend chart">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 4, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-income)" stopOpacity={0.18} /><stop offset="100%" stopColor="var(--chart-income)" stopOpacity={0} /></linearGradient>
              <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--chart-expense)" stopOpacity={0.14} /><stop offset="100%" stopColor="var(--chart-expense)" stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 5" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} tickFormatter={(value: number) => formatCompactMinor(value, currency)} />
            <Tooltip content={({ active, payload }) => active && payload?.length ? (
              <div className="chart-tooltip text-xs"><p className="mb-1 font-medium">{payload[0]?.payload.key}</p>{payload.map((entry) => <p key={`${entry.name}-${entry.value}`} className="py-0.5">{entry.dataKey === 'income' ? 'Income' : 'Expenses'}: {formatMinor(Number(entry.value), currency)}</p>)}</div>
            ) : null} />
            <Area type="monotone" dataKey="income" stroke="var(--chart-income)" strokeWidth={2.5} fill="url(#incomeFill)" />
            <Area type="monotone" dataKey="expenses" stroke="var(--chart-expense)" strokeWidth={2.5} fill="url(#expenseFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  )
}
