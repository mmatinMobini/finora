import { describe, expect, it } from 'vitest'
import {
  calculateBalance,
  calculateBudgetProgress,
  calculateCategoryTotals,
  calculateGoalProgress,
  calculateTotals,
  filterTransactions,
} from '@/domain/finance/calculations'
import type { Budget, FinancialGoal, Transaction } from '@/domain/types'

const transactions: Transaction[] = [
  {
    id: 'salary',
    description: 'Salary',
    amountMinor: 250000,
    type: 'income',
    categoryId: 'salary',
    date: '2025-01-02',
    createdAt: '2025-01-02T12:00:00.000Z',
    updatedAt: '2025-01-02T12:00:00.000Z',
  },
  {
    id: 'groceries',
    description: 'Groceries',
    amountMinor: 4500,
    type: 'expense',
    categoryId: 'food',
    date: '2025-01-10',
    note: 'Weekly shop',
    createdAt: '2025-01-10T12:00:00.000Z',
    updatedAt: '2025-01-10T12:00:00.000Z',
  },
  {
    id: 'train',
    description: 'Train pass',
    amountMinor: 3000,
    type: 'expense',
    categoryId: 'transportation',
    date: '2025-02-01',
    createdAt: '2025-02-01T12:00:00.000Z',
    updatedAt: '2025-02-01T12:00:00.000Z',
  },
]

describe('financial calculations', () => {
  it('calculates balance, net savings, and savings rate from signed transaction types', () => {
    expect(calculateBalance(transactions)).toBe(242500)
    expect(calculateTotals(transactions, { start: '2025-01-01', end: '2025-01-31' })).toEqual({
      incomeMinor: 250000,
      expensesMinor: 4500,
      savingsMinor: 245500,
      savingsRate: 0.982,
    })
  })

  it('returns no savings rate when there is no income', () => {
    expect(calculateTotals([transactions[1]!]).savingsRate).toBeNull()
  })

  it('aggregates only spending categories', () => {
    expect(calculateCategoryTotals(transactions)).toEqual([
      { categoryId: 'food', name: 'Food', amountMinor: 4500 },
      { categoryId: 'transportation', name: 'Transportation', amountMinor: 3000 },
    ])
  })

  it('reports exact budget and goal progress, capping only the visual percentage', () => {
    const budget: Budget = {
      id: 'food-budget',
      categoryId: 'food',
      limitMinor: 4000,
      period: 'monthly',
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
    }
    const budgetProgress = calculateBudgetProgress(budget, transactions, new Date(2025, 0, 20))
    expect(budgetProgress).toMatchObject({
      spentMinor: 4500,
      remainingMinor: -500,
      percentUsed: 112.5,
      visualPercent: 100,
      status: 'exceeded',
    })

    const goal: FinancialGoal = {
      id: 'emergency-fund',
      name: 'Emergency fund',
      targetMinor: 10000,
      savedMinor: 12500,
      targetDate: '2025-12-31',
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
    }
    expect(calculateGoalProgress(goal)).toMatchObject({
      percentComplete: 125,
      visualPercent: 100,
      status: 'reached',
    })
  })

  it('combines search, type, category, and date filters conjunctively', () => {
    expect(filterTransactions(transactions, {
      query: 'weekly',
      type: 'expense',
      categoryId: 'food',
      startDate: '2025-01-01',
      endDate: '2025-01-31',
    }).map(({ id }) => id)).toEqual(['groceries'])
    expect(filterTransactions(transactions, {
      query: 'weekly',
      type: 'income',
    })).toEqual([])
  })
})
