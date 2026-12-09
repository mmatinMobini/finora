import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { preferencesSchema } from '@/domain/schemas/records'
import { useFinanceStore } from '@/data/store/finance-store'
import type { Currency, Theme } from '@/domain/types'
import { Button, FormField, Input, Select } from '@/shared/components/FormField'
import { Panel } from '@/shared/components/Panel'
import { FeedbackState } from '@/shared/components/FeedbackState'

type PreferencesValues = z.output<typeof preferencesSchema>

export function SettingsForm() {
  const preferences = useFinanceStore((state) => state.data.preferences)
  const updatePreferences = useFinanceStore((state) => state.updatePreferences)
  const form = useForm<z.input<typeof preferencesSchema>, unknown, PreferencesValues>({
    resolver: zodResolver(preferencesSchema),
    defaultValues: {
      theme: preferences.theme,
      currency: preferences.currency,
      profile: {
        displayName: preferences.profile.displayName ?? '',
        email: preferences.profile.email ?? '',
      },
    },
  })
  const theme = useWatch({ control: form.control, name: 'theme' })
  const error = form.formState.errors.profile?.email?.message ?? form.formState.errors.profile?.displayName?.message

  function submit(values: PreferencesValues) {
    const result = updatePreferences({
      theme: values.theme,
      currency: values.currency,
      profile: {
        displayName: values.profile.displayName?.trim() || undefined,
        email: values.profile.email?.trim() || undefined,
      },
    })
    if (!result.ok) form.setError('root', { message: result.error })
  }

  return (
    <form className="space-y-5" noValidate onSubmit={form.handleSubmit(submit)}>
      <Panel>
        <h3 className="text-sm font-semibold">Appearance</h3>
        <p className="mt-1 text-xs text-muted-foreground">Choose a comfortable view for your day.</p>
        <fieldset className="mt-4">
          <legend className="mb-2 text-sm font-medium">Theme</legend>
          <div className="grid grid-cols-2 gap-3">
            {(['light', 'dark'] as const).map((value: Theme) => (
              <label key={value} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm capitalize ${theme === value ? 'border-primary bg-accent text-primary' : 'border-border text-muted-foreground'}`}>
                <input type="radio" value={value} className="accent-primary" {...form.register('theme')} />{value} mode
              </label>
            ))}
          </div>
        </fieldset>
      </Panel>
      <Panel>
        <h3 className="text-sm font-semibold">Regional preferences</h3>
        <p className="mt-1 text-xs text-muted-foreground">Currency changes how values are displayed; it does not convert saved amounts.</p>
        <div className="mt-4 max-w-sm">
          <FormField id="settings-currency" label="Display currency" error={form.formState.errors.currency?.message}>
            <Select id="settings-currency" {...form.register('currency')} onChange={(event) => form.setValue('currency', event.target.value as Currency)}>
              <option value="EUR">EUR · Euro (default)</option>
              <option value="USD">USD · US Dollar</option>
              <option value="GBP">GBP · Pound Sterling</option>
            </Select>
          </FormField>
        </div>
      </Panel>
      <Panel>
        <h3 className="text-sm font-semibold">Your profile</h3>
        <p className="mt-1 text-xs text-muted-foreground">Display details are stored locally on this device.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <FormField id="profile-name" label="Display name" error={form.formState.errors.profile?.displayName?.message}>
            <Input id="profile-name" placeholder="Your name" {...form.register('profile.displayName')} />
          </FormField>
          <FormField id="profile-email" label="Email (optional)" error={form.formState.errors.profile?.email?.message}>
            <Input id="profile-email" type="email" placeholder="you@example.com" {...form.register('profile.email')} />
          </FormField>
        </div>
      </Panel>
      {(error || form.formState.errors.root?.message) && <FeedbackState kind="error">{error ?? form.formState.errors.root?.message ?? 'Please check your preferences.'}</FeedbackState>}
      <div className="flex justify-end"><Button type="submit">Save preferences</Button></div>
    </form>
  )
}
