import { emptyAppData, parseAppData } from '@/domain/schemas/records'
import type { PersistedAppData } from '@/domain/types'

export const STORAGE_KEY = 'finora:local-data'
export const CURRENT_SCHEMA_VERSION = 1

export interface PersistenceResult<T> {
  ok: boolean
  value?: T
  error?: string
  empty?: boolean
}

export function validateStoredData(value: unknown): PersistedAppData {
  if (!value || typeof value !== 'object') {
    throw new Error('Saved Finora data is not a valid object.')
  }
  const candidate = value as { schemaVersion?: unknown }
  if (candidate.schemaVersion !== CURRENT_SCHEMA_VERSION) {
    throw new Error(
      `Saved Finora data uses unsupported version ${String(candidate.schemaVersion)}.`,
    )
  }
  return parseAppData(value)
}

export function createDefaultData(): PersistedAppData {
  return emptyAppData()
}
