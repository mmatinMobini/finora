import { getCategoryName } from '@/domain/categories/categories'
import { currentPeriodRange } from '@/domain/finance/dates'
import type {
  Budget,
  BudgetProgress,
  BudgetStatus,
  BudgetPeriod,
  FinancialGoal,
  GoalProgress,
  GoalStatus,
  Transaction,
  TransactionFilters,
  TransactionType,
} from '@/domain/types'

export interface MoneyTotals {
  incomeMinor: number
  expensesMinor: number
  savingsMinor: number
  savingsRate: number | null
}

export function calculateBalance(transactions: readonly Transaction[]): number {
  return transactions.reduce(
    (balance, transaction) =>
      balance +
      (transaction.type === 'income'
        ? transaction.amountMinor
        : -transaction.amountMinor),
    0,
  )
}

export function calculateTotals(
  transactions: readonly Transaction[],
  range?: { start: string; end: string },
): MoneyTotals {
  const selected = range
    ? transactions.filter(
        (transaction) =>
          transaction.date >= range.start && transaction.date <= range.end,
      )
    : transactions
  const incomeMinor = selected
    .filter((transaction) => transaction.type === 'income')
    .reduce((total, transaction) => total + transaction.amountMinor, 0)
  const expensesMinor = selected
    .filter((transaction) => transaction.type === 'expense')
    .reduce((total, transaction) => total + transaction.amountMinor, 0)
  const savingsMinor = incomeMinor - expensesMinor
  return {
    incomeMinor,
    expensesMinor,
    savingsMinor,
    savingsRate: incomeMinor > 0 ? savingsMinor / incomeMinor : null,
  }
}

export function calculateSavings(
  transactions: readonly Transaction[],
  range?: { start: string; end: string },
): number {
  const totals = calculateTotals(transactions, range)
  return totals.incomeMinor - totals.expensesMinor
}

export function calculateCategoryTotals(
  transactions: readonly Transaction[],
  range?: { start: string; end: string },
): Array<{ categoryId: Transaction['categoryId']; name: string; amountMinor: number }> {
  const totals = new Map<Transaction['categoryId'], number>()
  for (const transaction of transactions) {
    if (transaction.type !== 'expense') continue
    if (range && (transaction.date < range.start || transaction.date > range.end)) continue
    totals.set(
      transaction.categoryId,
      (totals.get(transaction.categoryId) ?? 0) + transaction.amountMinor,
    )
  }
  return [...totals].map(([categoryId, amountMinor]) => ({
    categoryId,
    name: getCategoryName(categoryId),
    amountMinor,
  }))
}

export function calculateBudgetProgress(
  budget: Budget,
  transactions: readonly Transaction[],
  now = new Date(),
): BudgetProgress {
  const range = currentPeriodRange(budget.period, now)
  const spentMinor = transactions.reduce(
    (total, transaction) =>
      transaction.type === 'expense' &&
      transaction.categoryId === budget.categoryId &&
      transaction.date >= range.start &&
      transaction.date <= range.end
        ? total + transaction.amountMinor
        : total,
    0,
  )
  const percentUsed = (spentMinor / budget.limitMinor) * 100
  const status: BudgetStatus =
    spentMinor > budget.limitMinor
      ? 'exceeded'
      : spentMinor === budget.limitMinor
        ? 'at-limit'
        : 'under-limit'
  return {
    budget,
    spentMinor,
    remainingMinor: budget.limitMinor - spentMinor,
    percentUsed,
    visualPercent: Math.min(100, percentUsed),
    status,
  }
}

export function calculateGoalProgress(goal: FinancialGoal): GoalProgress {
  const percentComplete = (goal.savedMinor / goal.targetMinor) * 100
  const status: GoalStatus =
    goal.savedMinor >= goal.targetMinor ? 'reached' : 'in-progress'
  return {
    goal,
    percentComplete,
    visualPercent: Math.min(100, percentComplete),
    status,
  }
}

export function filterTransactions(
  transactions: readonly Transaction[],
  filters: TransactionFilters,
): Transaction[] {
  const query = filters.query.trim().toLocaleLowerCase()
  return transactions.filter((transaction) => {
    if (filters.type && transaction.type !== filters.type) return false
    if (filters.categoryId && transaction.categoryId !== filters.categoryId) return false
    if (filters.startDate && transaction.date < filters.startDate) return false
    if (filters.endDate && transaction.date > filters.endDate) return false
    if (query) {
      const content = [
        transaction.description,
        transaction.note ?? '',
        getCategoryName(transaction.categoryId),
      ]
        .join(' ')
        .toLocaleLowerCase()
      if (!content.includes(query)) return false
    }
    return true
  })
}

export function calculateMonthlyTotals(
  transactions: readonly Transaction[],
  month: string,
): MoneyTotals {
  const range = {
    start: `${month}-01`,
    end: (() => {
      const [year, monthNumber] = month.split('-').map(Number)
      const day = new Date(year, monthNumber, 0).getDate()
      return `${month}-${String(day).padStart(2, '0')}`
    })(),
  }
  return calculateTotals(transactions, range)
}

export function calculatePeriodSpending(
  transactions: readonly Transaction[],
  period: BudgetPeriod,
  now = new Date(),
): number {
  const range = currentPeriodRange(period, now)
  return calculateTotals(transactions.filter((transaction) => transaction.type === 'expense'), range).expensesMinor
}

export function calculateTypeTotal(
  transactions: readonly Transaction[],
  type: TransactionType,
): number {
  return transactions
    .filter((transaction) => transaction.type === type)
    .reduce((total, transaction) => total + transaction.amountMinor, 0)
}
