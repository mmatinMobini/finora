import type { Currency } from '@/domain/types'

const CURRENCY_EXPONENT: Record<Currency, number> = {
  EUR: 2,
  USD: 2,
  GBP: 2,
}

export function parseAmountToMinor(value: string): number | null {
  const normalized = value.trim().replace(',', '.')
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) return null
  const [whole = '0', fraction = ''] = normalized.split('.')
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
  return Number.isSafeInteger(amount) ? amount : null
}

export function formatMinor(
  amountMinor: number,
  currency: Currency = 'EUR',
  locale = 'en-IE',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: CURRENCY_EXPONENT[currency],
    maximumFractionDigits: CURRENCY_EXPONENT[currency],
  }).format(amountMinor / 100)
}

export function formatCompactMinor(
  amountMinor: number,
  currency: Currency = 'EUR',
): string {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amountMinor / 100)
}

export function minorToInput(amountMinor: number): string {
  return `${Math.floor(amountMinor / 100)}.${String(amountMinor % 100).padStart(2, '0')}`
}
