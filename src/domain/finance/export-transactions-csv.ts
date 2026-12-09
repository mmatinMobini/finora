import { getCategoryName } from '@/domain/categories/categories'
import type { Transaction } from '@/domain/types'

const HEADERS = [
  'Description',
  'Amount',
  'Type',
  'Category',
  'Date',
  'Note',
  'Recurring',
]

function escapeCsv(value: string): string {
  return `"${value.replaceAll('"', '""')}"`
}

export function transactionsToCsv(transactions: readonly Transaction[]): string {
  const rows = transactions.map((transaction) => [
    transaction.description,
    (transaction.amountMinor / 100).toFixed(2),
    transaction.type,
    getCategoryName(transaction.categoryId),
    transaction.date,
    transaction.note ?? '',
    transaction.isRecurring ? 'Yes' : 'No',
  ])
  return [HEADERS, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\r\n')
}

export function downloadTransactionsCsv(transactions: readonly Transaction[]): boolean {
  if (!transactions.length) return false
  const file = new Blob(['\uFEFF', transactionsToCsv(transactions)], {
    type: 'text/csv;charset=utf-8',
  })
  const url = URL.createObjectURL(file)
  try {
    const link = document.createElement('a')
    link.href = url
    link.download = `finora-transactions-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
  } finally {
    URL.revokeObjectURL(url)
  }
  return true
}
