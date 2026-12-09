import {
  calculateBalance,
  calculateBudgetProgress,
  calculateCategoryTotals,
  calculateGoalProgress,
  calculateMonthlyTotals,
  calculateTotals,
  filterTransactions,
} from '@/domain/finance/calculations'
import { currentPeriodRange } from '@/domain/finance/dates'
import type {
  BudgetPeriod,
  PersistedAppData,
  TransactionFilters,
} from '@/domain/types'

export const selectBalance = (data: PersistedAppData) =>
  calculateBalance(data.transactions)

export const selectTotals = (data: PersistedAppData, month?: string) =>
  month
    ? calculateMonthlyTotals(data.transactions, month)
    : calculateTotals(data.transactions)

export const selectRecentTransactions = (data: PersistedAppData, limit = 5) =>
  [...data.transactions]
    .sort((left, right) => right.date.localeCompare(left.date))
    .slice(0, limit)

export const selectFilteredTransactions = (
  data: PersistedAppData,
  filters: TransactionFilters,
) =>
  filterTransactions(data.transactions, filters).sort((left, right) =>
    right.date.localeCompare(left.date),
  )

export const selectCategoryTotals = (
  data: PersistedAppData,
  month: string,
) => calculateCategoryTotals(data.transactions, {
  start: `${month}-01`,
  end: (() => {
    const [year, monthNumber] = month.split('-').map(Number)
    return `${month}-${String(new Date(year, monthNumber, 0).getDate()).padStart(2, '0')}`
  })(),
})

export const selectBudgetProgress = (
  data: PersistedAppData,
  now = new Date(),
) =>
  data.budgets.map((budget) =>
    calculateBudgetProgress(budget, data.transactions, now),
  )

export const selectGoalProgress = (data: PersistedAppData) =>
  data.goals.map(calculateGoalProgress)

export function selectPeriodTotals(
  data: PersistedAppData,
  period: BudgetPeriod,
  now = new Date(),
) {
  return calculateTotals(data.transactions, currentPeriodRange(period, now))
}
