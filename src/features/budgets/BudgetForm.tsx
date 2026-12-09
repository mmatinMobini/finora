import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { EXPENSE_CATEGORIES } from '@/domain/categories/categories'
import { budgetFormSchema } from '@/domain/schemas/records'
import { Button, FormField, Input, Select } from '@/shared/components/FormField'

export type BudgetFormValues = z.output<typeof budgetFormSchema>

export function BudgetForm({
  onCancel,
  onSubmit,
  busy = false,
}: {
  onCancel: () => void
  onSubmit: (values: BudgetFormValues) => void
  busy?: boolean
}) {
  const form = useForm<z.input<typeof budgetFormSchema>, unknown, BudgetFormValues>({
    resolver: zodResolver(budgetFormSchema),
    defaultValues: { categoryId: 'food', limit: '', period: 'monthly' },
  })
  return (
    <form className="space-y-4" noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FormField id="budget-category" label="Spending category" error={form.formState.errors.categoryId?.message}>
        <Select id="budget-category" {...form.register('categoryId')}>
          {EXPENSE_CATEGORIES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </Select>
      </FormField>
      <FormField id="budget-limit" label="Spending limit" error={form.formState.errors.limit?.message}>
        <Input id="budget-limit" inputMode="decimal" placeholder="500.00" {...form.register('limit')} />
      </FormField>
      <FormField id="budget-period" label="Time period" error={form.formState.errors.period?.message}>
        <Select id="budget-period" {...form.register('period')}>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </Select>
      </FormField>
      <div className="flex justify-end gap-2 border-t border-border pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Create budget'}</Button>
      </div>
    </form>
  )
}
