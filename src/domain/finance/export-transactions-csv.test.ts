import { describe, expect, it } from 'vitest'
import { transactionsToCsv } from '@/domain/finance/export-transactions-csv'
import type { Transaction } from '@/domain/types'

describe('transaction CSV export', () => {
  it('writes stable headers and correctly escapes quotes, commas, and line breaks', () => {
    const transaction: Transaction = {
      id: '1',
      description: 'Cafe, "Central"',
      amountMinor: 1250,
      type: 'expense',
      categoryId: 'food',
      date: '2025-01-15',
      note: 'First line\nSecond line',
      isRecurring: true,
      createdAt: '2025-01-15T12:00:00.000Z',
      updatedAt: '2025-01-15T12:00:00.000Z',
    }
    expect(transactionsToCsv([transaction])).toBe([
      '"Description","Amount","Type","Category","Date","Note","Recurring"',
      '"Cafe, ""Central""","12.50","expense","Food","2025-01-15","First line\nSecond line","Yes"',
    ].join('\r\n'))
  })
})
