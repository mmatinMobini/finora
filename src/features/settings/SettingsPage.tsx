import { ShieldCheck, SlidersHorizontal } from 'lucide-react'
import { PageHeader } from '@/shared/components/PageHeader'
import { Panel } from '@/shared/components/Panel'
import { SettingsForm } from '@/features/settings/SettingsForm'

export function SettingsPage() {
  return (
    <>
      <PageHeader eyebrow="Make it yours" title="Settings" description="A few small choices to make Finora feel like your own." />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <SettingsForm />
        <Panel className="flex gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-positive/10 text-positive"><ShieldCheck className="size-5" /></span>
          <div><h3 className="text-sm font-semibold">Your data stays local</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Finora saves records in this browser on this device. There is no bank connection or cloud account in this demo.</p></div>
        </Panel>
      </div>
      <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground"><SlidersHorizontal className="size-3.5" />Preferences are saved to this browser.</p>
    </>
  )
}
