import {
  endOfMonth,
  endOfWeek,
  endOfYear,
  format,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from 'date-fns'
import type { BudgetPeriod, DateRange } from '@/domain/types'

export function toDateOnly(date: Date): string {
  return format(date, 'yyyy-MM-dd')
}

export function currentPeriodRange(
  period: BudgetPeriod | 'month',
  now = new Date(),
): DateRange {
  if (period === 'weekly') {
    return {
      start: toDateOnly(startOfWeek(now, { weekStartsOn: 1 })),
      end: toDateOnly(endOfWeek(now, { weekStartsOn: 1 })),
    }
  }
  if (period === 'yearly') {
    return {
      start: toDateOnly(startOfYear(now)),
      end: toDateOnly(endOfYear(now)),
    }
  }
  return {
    start: toDateOnly(startOfMonth(now)),
    end: toDateOnly(endOfMonth(now)),
  }
}

export function monthRange(month: string): DateRange {
  const [year, index] = month.split('-').map(Number)
  const date = new Date(year, index - 1, 1)
  return {
    start: toDateOnly(startOfMonth(date)),
    end: toDateOnly(endOfMonth(date)),
  }
}

export function currentMonthValue(now = new Date()): string {
  return format(now, 'yyyy-MM')
}

export function formatMonthLabel(month: string, locale = 'en-IE'): string {
  const [year, monthNumber] = month.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, monthNumber - 1, 1))
}

export function formatDateOnly(date: string, locale = 'en-IE'): string {
  const [year, month, day] = date.split('-').map(Number)
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

export function previousMonth(value: string): string {
  const [year, month] = value.split('-').map(Number)
  const date = new Date(year, month - 2, 1)
  return format(date, 'yyyy-MM')
}

export function addMonthsToMonth(value: string, amount: number): string {
  const [year, month] = value.split('-').map(Number)
  return format(new Date(year, month - 1 + amount, 1), 'yyyy-MM')
}
