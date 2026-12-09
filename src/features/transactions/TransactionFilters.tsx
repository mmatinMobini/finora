import { X } from 'lucide-react'
import { CATEGORIES } from '@/domain/categories/categories'
import type { CategoryId, TransactionFilters as Filters, TransactionType } from '@/domain/types'
import { Button, FormField, Input, Select } from '@/shared/components/FormField'

export function TransactionFilters({
  filters,
  onChange,
  onClear,
}: {
  filters: Filters
  onChange: (filters: Filters) => void
  onClear: () => void
}) {
  const active = !!filters.type || !!filters.categoryId || !!filters.startDate || !!filters.endDate
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <FormField id="transaction-search" label="Search transactions">
          <Input id="transaction-search" type="search" placeholder="Description, note, category…" value={filters.query} onChange={(event) => onChange({ ...filters, query: event.target.value })} />
        </FormField>
        <FormField id="filter-type" label="Type">
          <Select id="filter-type" value={filters.type ?? ''} onChange={(event) => onChange({ ...filters, type: (event.target.value || undefined) as TransactionType | undefined })}>
            <option value="">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </Select>
        </FormField>
        <FormField id="filter-category" label="Category">
          <Select id="filter-category" value={filters.categoryId ?? ''} onChange={(event) => onChange({ ...filters, categoryId: (event.target.value || undefined) as CategoryId | undefined })}>
            <option value="">All categories</option>
            {CATEGORIES.map((category) => <option key={category.id} value={category.id}>{category.name} · {category.type}</option>)}
          </Select>
        </FormField>
        <div className="grid grid-cols-2 gap-2">
          <FormField id="filter-start" label="From">
            <Input id="filter-start" type="date" value={filters.startDate ?? ''} onChange={(event) => onChange({ ...filters, startDate: event.target.value || undefined })} />
          </FormField>
          <FormField id="filter-end" label="To">
            <Input id="filter-end" type="date" value={filters.endDate ?? ''} onChange={(event) => onChange({ ...filters, endDate: event.target.value || undefined })} />
          </FormField>
        </div>
      </div>
      {active && <Button type="button" variant="ghost" className="min-h-8 px-2 text-xs" onClick={onClear}><X className="size-3.5" /> Clear filters</Button>}
    </div>
  )
}
