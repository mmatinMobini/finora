import { z } from 'zod'
import {
  CATEGORIES,
} from '@/domain/categories/categories'
import {
  DEFAULT_PREFERENCES,
  EMPTY_APP_DATA,
  EXPENSE_CATEGORY_IDS,
  INCOME_CATEGORY_IDS,
  type CategoryId,
  type PersistedAppData,
} from '@/domain/types'
import { parseAmountToMinor } from '@/domain/finance/money'

const categoryIds = CATEGORIES.map((category) => category.id) as [
  CategoryId,
  ...CategoryId[],
]
export const categoryIdSchema = z.enum(categoryIds)
export const dateOnlySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter a valid date.')
  .refine((value) => {
    const [year, month, day] = value.split('-').map(Number)
    const date = new Date(year, month - 1, day)
    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    )
  }, 'Enter a valid calendar date.')

export const transactionSchema = z
  .object({
    id: z.string().min(1),
    description: z.string().trim().min(1, 'Add a description.').max(120),
    amountMinor: z.number().int().positive().safe(),
    type: z.enum(['income', 'expense']),
    categoryId: categoryIdSchema,
    date: dateOnlySchema,
    note: z.string().trim().max(500).optional(),
    isRecurring: z.boolean().optional(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
  })
  .superRefine((value, context) => {
    const valid = value.type === 'income'
      ? (INCOME_CATEGORY_IDS as readonly string[]).includes(value.categoryId)
      : (EXPENSE_CATEGORY_IDS as readonly string[]).includes(value.categoryId)
    if (!valid) {
      context.addIssue({
        code: 'custom',
        message: 'Choose a category that matches the transaction type.',
        path: ['categoryId'],
      })
    }
  })

export const transactionFormSchema = z
  .object({
    description: z.string().trim().min(1, 'Add a description.').max(120),
    amount: z.string().trim().min(1, 'Enter an amount.'),
    type: z.enum(['income', 'expense']),
    categoryId: categoryIdSchema,
    date: dateOnlySchema,
    note: z.string().trim().max(500).optional(),
    isRecurring: z.boolean().optional(),
  })
  .superRefine((value, context) => {
    const amountMinor = parseAmountToMinor(value.amount)
    if (amountMinor === null || amountMinor <= 0) {
      context.addIssue({
        code: 'custom',
        message: 'Enter a positive amount with no more than two decimal places.',
        path: ['amount'],
      })
    }
    const valid = value.type === 'income'
      ? (INCOME_CATEGORY_IDS as readonly string[]).includes(value.categoryId)
      : (EXPENSE_CATEGORY_IDS as readonly string[]).includes(value.categoryId)
    if (!valid) {
      context.addIssue({
        code: 'custom',
        message: 'Choose a category that matches the transaction type.',
        path: ['categoryId'],
      })
    }
  })

export const budgetSchema = z.object({
  id: z.string().min(1),
  categoryId: z.enum(EXPENSE_CATEGORY_IDS),
  limitMinor: z.number().int().positive().safe(),
  period: z.enum(['weekly', 'monthly', 'yearly']),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export const budgetFormSchema = z.object({
  categoryId: z.enum(EXPENSE_CATEGORY_IDS),
  limit: z.string().trim().min(1, 'Enter a spending limit.').refine((value) => {
    const amountMinor = parseAmountToMinor(value)
    return amountMinor !== null && amountMinor > 0
  }, 'Enter a positive amount with no more than two decimal places.'),
  period: z.enum(['weekly', 'monthly', 'yearly']),
})

export const goalSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(80),
  targetMinor: z.number().int().positive().safe(),
  savedMinor: z.number().int().nonnegative().safe().default(0),
  targetDate: dateOnlySchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export const goalFormSchema = z.object({
  name: z.string().trim().min(1, 'Name your goal.').max(80),
  target: z.string().trim().min(1, 'Enter a target amount.').refine((value) => {
    const amountMinor = parseAmountToMinor(value)
    return amountMinor !== null && amountMinor > 0
  }, 'Enter a positive amount with no more than two decimal places.'),
  saved: z.string().trim().optional().default('0').refine((value) => {
    const amountMinor = parseAmountToMinor(value)
    return amountMinor !== null
  }, 'Enter zero or a positive amount with no more than two decimal places.'),
  targetDate: dateOnlySchema,
})

export const preferencesSchema = z.object({
  theme: z.enum(['light', 'dark']).default(DEFAULT_PREFERENCES.theme),
  currency: z.enum(['EUR', 'USD', 'GBP']).default(DEFAULT_PREFERENCES.currency),
  profile: z.object({
    displayName: z.string().trim().max(80).optional(),
    email: z.union([z.literal(''), z.email()]).optional(),
  }),
})

export const persistedAppDataSchema = z.object({
  schemaVersion: z.literal(1),
  transactions: z.array(transactionSchema),
  budgets: z.array(budgetSchema),
  goals: z.array(goalSchema),
  preferences: preferencesSchema,
})

export function parseAppData(value: unknown): PersistedAppData {
  return persistedAppDataSchema.parse(value)
}

export function emptyAppData(): PersistedAppData {
  return structuredClone(EMPTY_APP_DATA)
}
