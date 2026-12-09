import type {
  Category,
  CategoryId,
  ExpenseCategoryId,
  IncomeCategoryId,
  TransactionType,
} from '@/domain/types'

export const CATEGORIES = [
  { id: 'salary', name: 'Salary', type: 'income' },
  { id: 'freelance', name: 'Freelance', type: 'income' },
  { id: 'business', name: 'Business', type: 'income' },
  { id: 'investment', name: 'Investment', type: 'income' },
  { id: 'gift', name: 'Gift', type: 'income' },
  { id: 'other-income', name: 'Other', type: 'income' },
  { id: 'food', name: 'Food', type: 'expense' },
  { id: 'shopping', name: 'Shopping', type: 'expense' },
  { id: 'transportation', name: 'Transportation', type: 'expense' },
  { id: 'entertainment', name: 'Entertainment', type: 'expense' },
  { id: 'bills', name: 'Bills', type: 'expense' },
  { id: 'health', name: 'Health', type: 'expense' },
  { id: 'education', name: 'Education', type: 'expense' },
  { id: 'subscriptions', name: 'Subscriptions', type: 'expense' },
  { id: 'housing', name: 'Housing', type: 'expense' },
  { id: 'other-expense', name: 'Other', type: 'expense' },
] as const satisfies readonly Category[]

export const INCOME_CATEGORIES = CATEGORIES.filter(
  (category) => category.type === 'income',
)
export const EXPENSE_CATEGORIES = CATEGORIES.filter(
  (category) => category.type === 'expense',
)

const categoriesById = new Map<CategoryId, Category>(
  CATEGORIES.map((category) => [category.id, category]),
)

export function getCategory(id: CategoryId): Category {
  const category = categoriesById.get(id)
  if (!category) throw new Error(`Unknown category: ${id}`)
  return category
}

export function getCategoryName(id: CategoryId): string {
  return getCategory(id).name
}

export function getCategoriesForType(type: TransactionType): readonly Category[] {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export function isCategoryForType(
  id: CategoryId,
  type: TransactionType,
): id is IncomeCategoryId | ExpenseCategoryId {
  return getCategory(id).type === type
}
