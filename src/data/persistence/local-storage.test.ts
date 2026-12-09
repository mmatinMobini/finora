import { describe, expect, it, vi } from 'vitest'
import { loadAppData, saveAppData } from '@/data/persistence/local-storage'
import { createDefaultData, STORAGE_KEY } from '@/data/persistence/migrations'

function memoryStorage(initial: string | null = null) {
  let value = initial
  return {
    getItem: vi.fn(() => value),
    setItem: vi.fn((_key: string, nextValue: string) => { value = nextValue }),
    removeItem: vi.fn(() => { value = null }),
  }
}

describe('local persistence', () => {
  it('provides safe defaults for missing data and round-trips valid data', () => {
    const storage = memoryStorage()
    expect(loadAppData(storage)).toMatchObject({ ok: true, empty: true, value: createDefaultData() })
    expect(saveAppData(createDefaultData(), storage)).toEqual({ ok: true })
    expect(storage.setItem).toHaveBeenCalledWith(STORAGE_KEY, expect.any(String))
    expect(loadAppData(storage)).toMatchObject({ ok: true, empty: false, value: createDefaultData() })
  })

  it('preserves malformed data and reports storage write errors', () => {
    const malformed = memoryStorage('{invalid')
    expect(loadAppData(malformed)).toMatchObject({ ok: false })
    expect(malformed.getItem).toHaveBeenCalled()

    const failingStorage = {
      ...memoryStorage(),
      setItem: vi.fn(() => { throw new Error('quota exceeded') }),
    }
    expect(saveAppData(createDefaultData(), failingStorage)).toMatchObject({
      ok: false,
      error: 'quota exceeded',
    })
  })
})
