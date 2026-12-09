import { ArrowRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/FormField'
import { EmptyState } from '@/shared/components/EmptyState'
import { Panel } from '@/shared/components/Panel'

export function DashboardEmptyState() {
  return (
    <Panel>
      <EmptyState
        icon={<Compass className="size-5" />}
        title="A clearer view starts with one small step"
        description="Add your first transaction and Finora will begin shaping a simple, honest picture of your finances."
        action={<Button asChild><Link to="/transactions">Add your first transaction <ArrowRight className="size-4" /></Link></Button>}
      />
    </Panel>
  )
}
