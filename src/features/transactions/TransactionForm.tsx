import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { z } from 'zod'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/domain/categories/categories'
import { transactionFormSchema } from '@/domain/schemas/records'
import { toDateOnly } from '@/domain/finance/dates'
import { minorToInput } from '@/domain/finance/money'
import type { Transaction } from '@/domain/types'
import { Button, FormField, Input, Select, Textarea } from '@/shared/components/FormField'

export type TransactionFormValues = z.output<typeof transactionFormSchema>

interface TransactionFormProps {
  transaction?: Transaction
  onCancel: () => void
  onSubmit: (values: TransactionFormValues) => void
  submitting?: boolean
}

export function TransactionForm({
  transaction,
  onCancel,
  onSubmit,
  submitting = false,
}: TransactionFormProps) {
  const form = useForm<z.input<typeof transactionFormSchema>, unknown, TransactionFormValues>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      description: transaction?.description ?? '',
      amount: transaction ? minorToInput(transaction.amountMinor) : '',
      type: transaction?.type ?? 'expense',
      categoryId: transaction?.categoryId ?? 'food',
      date: transaction?.date ?? toDateOnly(new Date()),
      note: transaction?.note ?? '',
      isRecurring: transaction?.isRecurring ?? false,
    },
  })
  const type = useWatch({ control: form.control, name: 'type' }) ?? 'expense'
  const categoryId = useWatch({ control: form.control, name: 'categoryId' })
  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  useEffect(() => {
    if (!categories.some((category) => category.id === categoryId)) {
      form.setValue('categoryId', categories[0]!.id, { shouldValidate: true })
    }
  }, [categories, categoryId, form])

  return (
    <form className="space-y-4" noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FormField id="transaction-type" label="Type" error={form.formState.errors.type?.message}>
        <Select id="transaction-type" {...form.register('type')}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </Select>
      </FormField>
      <FormField id="transaction-description" label="Description" error={form.formState.errors.description?.message}>
        <Input id="transaction-description" placeholder={type === 'income' ? 'Monthly salary' : 'Weekly groceries'} autoFocus {...form.register('description')} />
      </FormField>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField id="transaction-amount" label="Amount" error={form.formState.errors.amount?.message}>
          <Input id="transaction-amount" inputMode="decimal" placeholder="0.00" {...form.register('amount')} />
        </FormField>
        <FormField id="transaction-category" label="Category" error={form.formState.errors.categoryId?.message}>
          <Select id="transaction-category" {...form.register('categoryId')}>
            {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </Select>
        </FormField>
      </div>
      <FormField id="transaction-date" label="Date" error={form.formState.errors.date?.message}>
        <Input id="transaction-date" type="date" {...form.register('date')} />
      </FormField>
      <FormField id="transaction-note" label="Note (optional)" error={form.formState.errors.note?.message}>
        <Textarea id="transaction-note" placeholder="Add a little context…" {...form.register('note')} />
      </FormField>
      <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground">
        <input type="checkbox" className="size-4 accent-primary" {...form.register('isRecurring')} />
        Recurring transaction
      </label>
      <div className="flex justify-end gap-2 border-t border-border pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={submitting}>{submitting ? 'Saving…' : transaction ? 'Save changes' : 'Add transaction'}</Button>
      </div>
    </form>
  )
}
