import { create } from 'zustand'
import { loadAppData, removeAppData, saveAppData } from '@/data/persistence/local-storage'
import { parseAmountToMinor } from '@/domain/finance/money'
import {
  budgetSchema,
  goalSchema,
  transactionSchema,
} from '@/domain/schemas/records'
import {
  EMPTY_APP_DATA,
  type AppPreferences,
  type Budget,
  type BudgetPeriod,
  type DemoAuthenticationState,
  type PersistedAppData,
  type Transaction,
  type TransactionType,
} from '@/domain/types'

type SaveResult = { ok: true } | { ok: false; error: string }

interface FinanceState {
  data: PersistedAppData
  initialized: boolean
  persistenceError: string | null
  notice: string | null
  auth: DemoAuthenticationState
  hydrate: () => void
  createTransaction: (input: {
    description: string
    amount: string
    type: TransactionType
    categoryId: Transaction['categoryId']
    date: string
    note?: string
    isRecurring?: boolean
  }) => SaveResult
  updateTransaction: (
    id: string,
    input: Parameters<FinanceState['createTransaction']>[0],
  ) => SaveResult
  deleteTransaction: (id: string) => SaveResult
  createBudget: (input: {
    categoryId: Budget['categoryId']
    limit: string
    period: BudgetPeriod
  }) => SaveResult
  createGoal: (input: {
    name: string
    target: string
    saved?: string
    targetDate: string
  }) => SaveResult
  updateGoal: (
    id: string,
    input: { name: string; target: string; saved: string; targetDate: string },
  ) => SaveResult
  updatePreferences: (preferences: AppPreferences) => SaveResult
  resetData: () => SaveResult
  setNotice: (notice: string | null) => void
  signInDemo: (displayName?: string) => void
  signOutDemo: () => void
}

function makeId(): string {
  return crypto.randomUUID()
}

function nowIso(): string {
  return new Date().toISOString()
}

function amountOrError(value: string): number | SaveResult {
  const amount = parseAmountToMinor(value)
  if (amount === null || amount <= 0) {
    return { ok: false, error: 'Enter a positive amount with no more than two decimal places.' }
  }
  return amount
}

function persist(next: PersistedAppData): SaveResult {
  if (useFinanceStore.getState().persistenceError) {
    return {
      ok: false,
      error:
        'Saved data could not be read. Clear the local data before making changes.',
    }
  }
  const result = saveAppData(next)
  return result.ok ? { ok: true } : { ok: false, error: result.error ?? 'Unable to save data.' }
}

export const useFinanceStore = create<FinanceState>((set, get) => ({
  data: structuredClone(EMPTY_APP_DATA),
  initialized: false,
  persistenceError: null,
  notice: null,
  auth: { status: 'signed-out' },

  hydrate: () => {
    if (get().initialized) return
    const result = loadAppData()
    if (result.ok && result.value) {
      set({
        data: result.value,
        initialized: true,
        persistenceError: null,
      })
      return
    }
    set({
      initialized: true,
      persistenceError:
        result.error ?? 'Saved data could not be read. It has not been changed.',
    })
  },

  createTransaction: (input) => {
    const amountMinor = amountOrError(input.amount)
    if (typeof amountMinor !== 'number') return amountMinor
    const timestamp = nowIso()
    const candidate = {
      id: makeId(),
      description: input.description.trim(),
      amountMinor,
      type: input.type,
      categoryId: input.categoryId,
      date: input.date,
      note: input.note?.trim() || undefined,
      isRecurring: input.isRecurring || undefined,
      createdAt: timestamp,
      updatedAt: timestamp,
    }
    const parsed = transactionSchema.safeParse(candidate)
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? 'Check transaction details.' }
    const next = { ...get().data, transactions: [parsed.data, ...get().data.transactions] }
    const result = persist(next)
    if (result.ok) set({ data: next, notice: 'Transaction added.' })
    return result
  },

  updateTransaction: (id, input) => {
    const amountMinor = amountOrError(input.amount)
    if (typeof amountMinor !== 'number') return amountMinor
    const existing = get().data.transactions.find((item) => item.id === id)
    if (!existing) return { ok: false, error: 'Transaction could not be found.' }
    const parsed = transactionSchema.safeParse({
      ...existing,
      ...input,
      amountMinor,
      description: input.description.trim(),
      note: input.note?.trim() || undefined,
      updatedAt: nowIso(),
    })
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? 'Check transaction details.' }
    const next = {
      ...get().data,
      transactions: get().data.transactions.map((item) => (item.id === id ? parsed.data : item)),
    }
    const result = persist(next)
    if (result.ok) set({ data: next, notice: 'Transaction updated.' })
    return result
  },

  deleteTransaction: (id) => {
    const next = {
      ...get().data,
      transactions: get().data.transactions.filter((item) => item.id !== id),
    }
    if (next.transactions.length === get().data.transactions.length) {
      return { ok: false, error: 'Transaction could not be found.' }
    }
    const result = persist(next)
    if (result.ok) set({ data: next, notice: 'Transaction deleted.' })
    return result
  },

  createBudget: (input) => {
    const limitMinor = amountOrError(input.limit)
    if (typeof limitMinor !== 'number') return limitMinor
    const timestamp = nowIso()
    const parsed = budgetSchema.safeParse({
      id: makeId(),
      categoryId: input.categoryId,
      limitMinor,
      period: input.period,
      createdAt: timestamp,
      updatedAt: timestamp,
    })
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? 'Check budget details.' }
    const next = { ...get().data, budgets: [parsed.data, ...get().data.budgets] }
    const result = persist(next)
    if (result.ok) set({ data: next, notice: 'Budget created.' })
    return result
  },

  createGoal: (input) => {
    const targetMinor = amountOrError(input.target)
    if (typeof targetMinor !== 'number') return targetMinor
    const savedMinor = input.saved?.trim() ? parseAmountToMinor(input.saved) : 0
    if (savedMinor === null || savedMinor < 0) {
      return { ok: false, error: 'Enter a valid saved amount.' }
    }
    const timestamp = nowIso()
    const parsed = goalSchema.safeParse({
      id: makeId(),
      name: input.name.trim(),
      targetMinor,
      savedMinor,
      targetDate: input.targetDate,
      createdAt: timestamp,
      updatedAt: timestamp,
    })
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? 'Check goal details.' }
    const next = { ...get().data, goals: [parsed.data, ...get().data.goals] }
    const result = persist(next)
    if (result.ok) set({ data: next, notice: 'Goal created.' })
    return result
  },

  updateGoal: (id, input) => {
    const existing = get().data.goals.find((item) => item.id === id)
    if (!existing) return { ok: false, error: 'Goal could not be found.' }
    const targetMinor = amountOrError(input.target)
    const savedMinor = parseAmountToMinor(input.saved)
    if (typeof targetMinor !== 'number') return targetMinor
    if (savedMinor === null) return { ok: false, error: 'Enter a valid saved amount.' }
    const parsed = goalSchema.safeParse({
      ...existing,
      name: input.name.trim(),
      targetMinor,
      savedMinor,
      targetDate: input.targetDate,
      updatedAt: nowIso(),
    })
    if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? 'Check goal details.' }
    const next = {
      ...get().data,
      goals: get().data.goals.map((item) => (item.id === id ? parsed.data : item)),
    }
    const result = persist(next)
    if (result.ok) set({ data: next, notice: 'Goal updated.' })
    return result
  },

  updatePreferences: (preferences) => {
    const next = { ...get().data, preferences }
    const result = persist(next)
    if (result.ok) set({ data: next, notice: 'Preferences saved.' })
    return result
  },

  resetData: () => {
    const result = removeAppData()
    if (!result.ok) return { ok: false, error: result.error ?? 'Saved data could not be removed.' }
    set({
      data: structuredClone(EMPTY_APP_DATA),
      persistenceError: null,
      notice: 'Local data cleared.',
    })
    return { ok: true }
  },

  setNotice: (notice) => set({ notice }),
  signInDemo: (displayName) =>
    set({ auth: { status: 'signed-in-demo', displayName: displayName?.trim() || undefined } }),
  signOutDemo: () => set({ auth: { status: 'signed-out' } }),
}))
