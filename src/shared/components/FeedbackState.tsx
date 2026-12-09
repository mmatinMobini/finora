import { AlertCircle, CheckCircle2, Info } from 'lucide-react'

interface FeedbackStateProps {
  kind: 'error' | 'success' | 'info'
  children: string
}

const styles = {
  error: 'border-negative/20 bg-negative/5 text-negative',
  success: 'border-positive/20 bg-positive/5 text-positive',
  info: 'border-primary/20 bg-accent text-primary',
}

export function FeedbackState({ kind, children }: FeedbackStateProps) {
  const Icon = kind === 'error' ? AlertCircle : kind === 'success' ? CheckCircle2 : Info
  return (
    <p className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-sm ${styles[kind]}`} role={kind === 'error' ? 'alert' : 'status'}>
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  )
}
