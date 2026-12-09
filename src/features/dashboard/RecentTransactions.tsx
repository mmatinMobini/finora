import { ArrowRight, ReceiptText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { selectRecentTransactions } from '@/domain/finance/selectors'
import { useFinanceStore } from '@/data/store/finance-store'
import { EmptyState } from '@/shared/components/EmptyState'
import { Button } from '@/shared/components/FormField'
import { Panel } from '@/shared/components/Panel'
import { SectionHeading } from '@/shared/components/PageHeader'
import { TransactionList } from '@/features/transactions/TransactionList'

export function RecentTransactions() {
  const data = useFinanceStore((state) => state.data)
  const recent = selectRecentTransactions(data, 5)
  return (
    <Panel>
      <SectionHeading
        title="Recent transactions"
        description="The latest activity in your ledger"
        action={<Button asChild variant="ghost" className="min-h-8 px-2 text-xs"><Link to="/transactions">See all <ArrowRight className="size-3.5" /></Link></Button>}
      />
      {recent.length ? (
        <TransactionList
          compact
          transactions={recent}
          currency={data.preferences.currency}
        />
      ) : (
        <EmptyState compact icon={<ReceiptText className="size-5" />} title="No activity yet" description="New transactions will appear here." />
      )}
    </Panel>
  )
}
