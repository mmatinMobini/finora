import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { calculateCategoryTotals } from '@/domain/finance/calculations'
import { formatMonthLabel } from '@/domain/finance/dates'
import { formatMinor } from '@/domain/finance/money'
import type { Currency, Transaction } from '@/domain/types'
import { EmptyState } from '@/shared/components/EmptyState'
import { Panel } from '@/shared/components/Panel'
import { SectionHeading } from '@/shared/components/PageHeader'

const COLORS = [
  'var(--chart-income)',
  'var(--chart-expense)',
  'var(--chart-secondary)',
  '#8d93b8',
  '#c59b69',
  '#7dabb2',
  '#bb8fa4',
  '#a1a58a',
]

export function CategorySpendingChart({
  transactions,
  currency,
  month,
}: {
  transactions: Transaction[]
  currency: Currency
  month: string
}) {
  const [year, monthNumber] = month.split('-').map(Number)
  const end = `${month}-${String(new Date(year, monthNumber, 0).getDate()).padStart(2, '0')}`
  const totals = calculateCategoryTotals(transactions, { start: `${month}-01`, end })
  const chartData = [...totals].sort((a, b) => b.amountMinor - a.amountMinor)
  const monthLabel = formatMonthLabel(month)
  return (
    <Panel className="min-w-0">
      <SectionHeading title="Where it goes" description={`Spending by category in ${monthLabel}`} />
      {chartData.length ? (
        <div className="grid items-center gap-2 sm:grid-cols-[minmax(130px,1fr)_minmax(120px,0.9fr)]">
          <div className="h-[210px] min-w-0" role="img" aria-label={`${monthLabel} expense category breakdown across ${chartData.length} categories`}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="amountMinor" nameKey="name" innerRadius="59%" outerRadius="84%" paddingAngle={3} stroke="none">
                  {chartData.map((entry, index) => <Cell key={entry.categoryId} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip content={({ active, payload }) => active && payload?.length ? (
                  <div className="chart-tooltip text-xs"><strong>{payload[0]?.payload.name}</strong><p>{formatMinor(Number(payload[0]?.value), currency)}</p></div>
                ) : null} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="space-y-2">
            {chartData.slice(0, 5).map((item, index) => (
              <li key={item.categoryId} className="flex items-center justify-between gap-2 text-xs">
                <span className="flex min-w-0 items-center gap-2 text-muted-foreground"><i className="size-2 shrink-0 rounded-full" style={{ background: COLORS[index % COLORS.length] }} /><span className="truncate">{item.name}</span></span>
                <strong className="money shrink-0 font-medium text-foreground">{formatMinor(item.amountMinor, currency)}</strong>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <EmptyState compact icon={<span className="text-sm font-semibold">0</span>} title={`No spending in ${monthLabel}`} description="Expense categories will appear here once you record spending." />
      )}
    </Panel>
  )
}
