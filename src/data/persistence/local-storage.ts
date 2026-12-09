import {
  createDefaultData,
  STORAGE_KEY,
  validateStoredData,
  type PersistenceResult,
} from '@/data/persistence/migrations'
import type { PersistedAppData } from '@/domain/types'

export interface StorageAdapter {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem(key: string): void
}

function browserStorage(): StorageAdapter {
  if (typeof window === 'undefined') throw new Error('Browser storage is unavailable.')
  return window.localStorage
}

export function loadAppData(
  storage?: StorageAdapter,
): PersistenceResult<PersistedAppData> {
  try {
    const serialized = (storage ?? browserStorage()).getItem(STORAGE_KEY)
    if (serialized === null) {
      return { ok: true, value: createDefaultData(), empty: true }
    }
    const parsed: unknown = JSON.parse(serialized)
    return { ok: true, value: validateStoredData(parsed), empty: false }
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : 'Saved data could not be read. It has not been changed.',
    }
  }
}

export function saveAppData(
  value: PersistedAppData,
  storage?: StorageAdapter,
): PersistenceResult<void> {
  try {
    const validated = validateStoredData(value)
    ;(storage ?? browserStorage()).setItem(STORAGE_KEY, JSON.stringify(validated))
    return { ok: true }
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : 'Data could not be saved. Your previous saved data is unchanged.',
    }
  }
}

export function removeAppData(
  storage?: StorageAdapter,
): PersistenceResult<void> {
  try {
    ;(storage ?? browserStorage()).removeItem(STORAGE_KEY)
    return { ok: true }
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error
          ? error.message
          : 'Saved data could not be removed.',
    }
  }
}
