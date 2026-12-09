import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'

export function Panel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <section className={cn('min-w-0 rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow-soft)] sm:p-6', className)}>{children}</section>
}

export function StatCard({
  label,
  value,
  caption,
  icon,
  tone = 'neutral',
}: {
  label: string
  value: string
  caption: string
  icon: ReactNode
  tone?: 'neutral' | 'positive' | 'negative'
}) {
  const iconTone =
    tone === 'positive'
      ? 'bg-positive/10 text-positive'
      : tone === 'negative'
        ? 'bg-negative/10 text-negative'
        : 'bg-accent text-primary'
  return (
    <Panel className="p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-muted-foreground sm:text-sm">{label}</p>
        <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${iconTone}`}>{icon}</span>
      </div>
      <p className="money mt-3 text-[22px] font-semibold tracking-tight sm:text-[25px]">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
    </Panel>
  )
}
