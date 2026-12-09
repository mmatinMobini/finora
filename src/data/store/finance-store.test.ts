import { beforeEach, describe, expect, it } from 'vitest'
import { useFinanceStore } from '@/data/store/finance-store'
import { STORAGE_KEY } from '@/data/persistence/migrations'
import { EMPTY_APP_DATA } from '@/domain/types'

function resetStore() {
  useFinanceStore.setState({
    data: structuredClone(EMPTY_APP_DATA),
    initialized: false,
    persistenceError: null,
    notice: null,
    auth: { status: 'signed-out' },
  })
}

const transactionInput = {
  description: 'Groceries',
  amount: '45.50',
  type: 'expense' as const,
  categoryId: 'food' as const,
  date: '2025-01-15',
}

describe('finance store persistence', () => {
  beforeEach(() => {
    localStorage.clear()
    resetStore()
  })

  it('persists a new transaction when stored data is healthy', () => {
    useFinanceStore.getState().hydrate()

    const result = useFinanceStore.getState().createTransaction(transactionInput)

    expect(result).toEqual({ ok: true })
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as {
      transactions: Array<{ description: string }>
    }
    expect(stored.transactions[0]?.description).toBe('Groceries')
  })

  it('does not overwrite unreadable saved data before an explicit reset', () => {
    localStorage.setItem(STORAGE_KEY, '{invalid')

    useFinanceStore.getState().hydrate()
    expect(useFinanceStore.getState().persistenceError).toBeTruthy()

    const result = useFinanceStore.getState().createTransaction(transactionInput)

    expect(result.ok).toBe(false)
    expect(localStorage.getItem(STORAGE_KEY)).toBe('{invalid')
  })
})
