export type TransactionType = 'income' | 'expense'
export type Theme = 'light' | 'dark'
export type Currency = 'EUR' | 'USD' | 'GBP'
export type BudgetPeriod = 'weekly' | 'monthly' | 'yearly'
export type BudgetStatus = 'under-limit' | 'at-limit' | 'exceeded'
export type GoalStatus = 'in-progress' | 'reached'
export type DemoAuthStatus = 'signed-out' | 'signed-in-demo'

export const INCOME_CATEGORY_IDS = [
  'salary',
  'freelance',
  'business',
  'investment',
  'gift',
  'other-income',
] as const

export const EXPENSE_CATEGORY_IDS = [
  'food',
  'shopping',
  'transportation',
  'entertainment',
  'bills',
  'health',
  'education',
  'subscriptions',
  'housing',
  'other-expense',
] as const

export type IncomeCategoryId = (typeof INCOME_CATEGORY_IDS)[number]
export type ExpenseCategoryId = (typeof EXPENSE_CATEGORY_IDS)[number]
export type CategoryId = IncomeCategoryId | ExpenseCategoryId

export interface Category {
  id: CategoryId
  name: string
  type: TransactionType
}

export interface Transaction {
  id: string
  description: string
  amountMinor: number
  type: TransactionType
  categoryId: CategoryId
  date: string
  note?: string
  isRecurring?: boolean
  createdAt: string
  updatedAt: string
}

export interface Budget {
  id: string
  categoryId: ExpenseCategoryId
  limitMinor: number
  period: BudgetPeriod
  createdAt: string
  updatedAt: string
}

export interface FinancialGoal {
  id: string
  name: string
  targetMinor: number
  savedMinor: number
  targetDate: string
  createdAt: string
  updatedAt: string
}

export interface UserProfile {
  displayName?: string
  email?: string
}

export interface AppPreferences {
  theme: Theme
  currency: Currency
  profile: UserProfile
}

export interface DemoAuthenticationState {
  status: DemoAuthStatus
  displayName?: string
}

export interface PersistedAppData {
  schemaVersion: 1
  transactions: Transaction[]
  budgets: Budget[]
  goals: FinancialGoal[]
  preferences: AppPreferences
}

export interface DateRange {
  start: string
  end: string
}

export interface TransactionFilters {
  query: string
  type?: TransactionType
  categoryId?: CategoryId
  startDate?: string
  endDate?: string
}

export interface BudgetProgress {
  budget: Budget
  spentMinor: number
  remainingMinor: number
  percentUsed: number
  visualPercent: number
  status: BudgetStatus
}

export interface GoalProgress {
  goal: FinancialGoal
  percentComplete: number
  visualPercent: number
  status: GoalStatus
}

export const DEFAULT_PREFERENCES: AppPreferences = {
  theme: 'light',
  currency: 'EUR',
  profile: {},
}

export const EMPTY_APP_DATA: PersistedAppData = {
  schemaVersion: 1,
  transactions: [],
  budgets: [],
  goals: [],
  preferences: DEFAULT_PREFERENCES,
}
