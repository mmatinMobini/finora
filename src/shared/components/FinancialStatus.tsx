import type { BudgetStatus, GoalStatus, TransactionType } from '@/domain/types'

export function FinancialStatus({
  status,
}: {
  status: BudgetStatus | GoalStatus | TransactionType
}) {
  const label: Record<typeof status, string> = {
    income: 'Income',
    expense: 'Expense',
    'under-limit': 'On track',
    'at-limit': 'At limit',
    exceeded: 'Over budget',
    'in-progress': 'In progress',
    reached: 'Reached',
  }
  const color =
    status === 'income' || status === 'under-limit' || status === 'reached'
      ? 'bg-positive/10 text-positive'
      : status === 'expense' || status === 'exceeded'
        ? 'bg-negative/10 text-negative'
        : 'bg-warning/10 text-warning'
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${color}`}>{label[status]}</span>
}
