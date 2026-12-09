import { describe, expect, it } from 'vitest'
import { formatMinor, minorToInput, parseAmountToMinor } from '@/domain/finance/money'

describe('money utilities', () => {
  it.each([
    ['12', 1200],
    ['12.3', 1230],
    ['12.15', 1215],
    ['12,15', 1215],
  ])('parses %s as exact minor units', (value, expected) => {
    expect(parseAmountToMinor(value)).toBe(expected)
  })

  it.each(['', '0.001', '-1.00', '1e3', '1.234', '90071992547410.00'])(
    'rejects invalid amount %s',
    (value) => expect(parseAmountToMinor(value)).toBeNull(),
  )

  it('formats display currency and editable values', () => {
    expect(minorToInput(1215)).toBe('12.15')
    expect(formatMinor(1215, 'EUR', 'en-IE')).toContain('12.15')
  })
})
