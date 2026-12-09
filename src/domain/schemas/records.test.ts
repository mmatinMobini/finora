import { describe, expect, it } from 'vitest'
import { budgetFormSchema, dateOnlySchema, goalFormSchema, transactionFormSchema } from '@/domain/schemas/records'

const validTransaction = {
  description: '  Monthly pay ',
  amount: '1.15',
  type: 'income' as const,
  categoryId: 'salary' as const,
  date: '2025-01-15',
}

describe('record form schemas', () => {
  it('accepts exact decimal amounts without floating point rounding errors', () => {
    expect(transactionFormSchema.safeParse(validTransaction).success).toBe(true)
    expect(budgetFormSchema.safeParse({
      categoryId: 'food',
      limit: '1.15',
      period: 'monthly',
    }).success).toBe(true)
    expect(goalFormSchema.safeParse({
      name: 'Travel',
      target: '1.15',
      saved: '0',
      targetDate: '2025-12-31',
    }).success).toBe(true)
  })

  it('rejects categories that do not match the transaction type', () => {
    expect(transactionFormSchema.safeParse({
      ...validTransaction,
      categoryId: 'food',
    }).success).toBe(false)
  })

  it('rejects impossible calendar dates and unsupported precision', () => {
    expect(dateOnlySchema.safeParse('2025-02-29').success).toBe(false)
    expect(transactionFormSchema.safeParse({
      ...validTransaction,
      amount: '1.159',
    }).success).toBe(false)
  })
})
