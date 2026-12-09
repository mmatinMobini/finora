import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { goalFormSchema } from '@/domain/schemas/records'
import type { FinancialGoal } from '@/domain/types'
import { minorToInput } from '@/domain/finance/money'
import { Button, FormField, Input } from '@/shared/components/FormField'

export type GoalFormValues = z.output<typeof goalFormSchema>

export function GoalForm({
  goal,
  onCancel,
  onSubmit,
  busy = false,
}: {
  goal?: FinancialGoal
  onCancel: () => void
  onSubmit: (values: GoalFormValues) => void
  busy?: boolean
}) {
  const form = useForm<z.input<typeof goalFormSchema>, unknown, GoalFormValues>({
    resolver: zodResolver(goalFormSchema),
    defaultValues: {
      name: goal?.name ?? '',
      target: goal ? minorToInput(goal.targetMinor) : '',
      saved: goal ? minorToInput(goal.savedMinor) : '0',
      targetDate: goal?.targetDate ?? '',
    },
  })
  return (
    <form className="space-y-4" noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FormField id="goal-name" label="Goal name" error={form.formState.errors.name?.message}>
        <Input id="goal-name" placeholder="A rainy-day fund" {...form.register('name')} />
      </FormField>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="goal-target" label="Target amount" error={form.formState.errors.target?.message}>
          <Input id="goal-target" inputMode="decimal" placeholder="5,000.00" {...form.register('target')} />
        </FormField>
        <FormField id="goal-saved" label="Already saved" error={form.formState.errors.saved?.message}>
          <Input id="goal-saved" inputMode="decimal" placeholder="0.00" {...form.register('saved')} />
        </FormField>
      </div>
      <FormField id="goal-date" label="Target date" error={form.formState.errors.targetDate?.message}>
        <Input id="goal-date" type="date" {...form.register('targetDate')} />
      </FormField>
      <div className="flex justify-end gap-2 border-t border-border pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={busy}>{busy ? 'Saving…' : goal ? 'Save changes' : 'Create goal'}</Button>
      </div>
    </form>
  )
}
