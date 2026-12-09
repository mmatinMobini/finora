import { useMemo, useState } from 'react'
import { Download, Plus, ReceiptText, SearchX } from 'lucide-react'
import { toast } from 'sonner'
import { useFinanceStore } from '@/data/store/finance-store'
import { calculateBalance, filterTransactions } from '@/domain/finance/calculations'
import { formatMinor } from '@/domain/finance/money'
import { downloadTransactionsCsv } from '@/domain/finance/export-transactions-csv'
import type { Transaction, TransactionFilters as Filters } from '@/domain/types'
import { ConfirmDialog } from '@/shared/components/ConfirmDialog'
import { EmptyState } from '@/shared/components/EmptyState'
import { Button } from '@/shared/components/FormField'
import { PageHeader } from '@/shared/components/PageHeader'
import { Panel } from '@/shared/components/Panel'
import { TransactionDetails } from '@/features/transactions/TransactionDetails'
import { TransactionEditor } from '@/features/transactions/TransactionEditor'
import { TransactionFilters } from '@/features/transactions/TransactionFilters'
import { TransactionList } from '@/features/transactions/TransactionList'

const EMPTY_FILTERS: Filters = { query: '' }
const PAGE_SIZE = 50

export function TransactionPage() {
  const transactions = useFinanceStore((state) => state.data.transactions)
  const currency = useFinanceStore((state) => state.data.preferences.currency)
  const deleteTransaction = useFinanceStore((state) => state.deleteTransaction)
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS)
  const [editorOpen, setEditorOpen] = useState(false)
  const [editing, setEditing] = useState<Transaction>()
  const [selected, setSelected] = useState<Transaction | null>(null)
  const [deleting, setDeleting] = useState<Transaction | null>(null)
  const [page, setPage] = useState(1)
  const filtered = useMemo(() => filterTransactions(transactions, filters).sort((a, b) => b.date.localeCompare(a.date)), [filters, transactions])
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  function edit(transaction: Transaction) {
    setSelected(null)
    setEditing(transaction)
    setEditorOpen(true)
  }

  function openNew() {
    setEditing(undefined)
    setEditorOpen(true)
  }

  function exportCsv() {
    try {
      if (!downloadTransactionsCsv(transactions)) {
        toast.info('Add a transaction before exporting your activity.')
        return
      }
      toast.success('Your transaction CSV is ready.')
    } catch {
      toast.error('The export could not be created. Please try again.')
    }
  }

  function confirmDelete() {
    if (!deleting) return
    const result = deleteTransaction(deleting.id)
    setDeleting(null)
    if (!result.ok) toast.error(result.error)
  }

  return (
    <>
      <PageHeader
        eyebrow="Your activity"
        title="Transactions"
        description="Every inflow and outflow, kept in one clear place."
        action={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={exportCsv}><Download className="size-4" /><span className="hidden sm:inline">Export CSV</span></Button>
            <Button onClick={openNew}><Plus className="size-4" />Add transaction</Button>
          </div>
        }
      />
      <Panel>
        <TransactionFilters
          filters={filters}
          onChange={(nextFilters) => { setFilters(nextFilters); setPage(1) }}
          onClear={() => { setFilters({ query: filters.query }); setPage(1) }}
        />
        <div className="mt-6 flex items-center justify-between border-b border-border pb-3">
          <h3 className="text-sm font-semibold">All transactions <span className="ml-1 font-normal text-muted-foreground">({filtered.length})</span></h3>
          <span className="text-xs text-muted-foreground">Net balance {formatMinor(calculateBalance(transactions), currency)}</span>
        </div>
        {filtered.length ? (
          <>
            <div className="mt-2 hidden md:block">
              <TransactionList transactions={visible} currency={currency} onSelect={setSelected} onEdit={edit} onDelete={setDeleting} />
            </div>
            <div className="mt-3 md:hidden">
              <TransactionList compact transactions={visible} currency={currency} onSelect={setSelected} onEdit={edit} onDelete={setDeleting} />
            </div>
            {filtered.length > PAGE_SIZE && (
              <nav aria-label="Transaction pages" className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                <p aria-live="polite" className="text-xs text-muted-foreground">
                  Page {currentPage} of {pageCount}
                </p>
                <div className="flex gap-2">
                  <Button variant="secondary" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</Button>
                  <Button variant="secondary" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</Button>
                </div>
              </nav>
            )}
          </>
        ) : transactions.length === 0 ? (
          <EmptyState icon={<ReceiptText className="size-5" />} title="Your activity starts here" description="Add your first income or expense to see a clearer picture of your money." action={<Button onClick={openNew}><Plus className="size-4" />Add transaction</Button>} />
        ) : (
          <EmptyState compact icon={<SearchX className="size-5" />} title="No matching transactions" description="Try a different search or clear some filters to find what you need." action={<Button variant="secondary" onClick={() => { setFilters({ query: '' }); setPage(1) }}>Clear search and filters</Button>} />
        )}
      </Panel>
      <TransactionEditor open={editorOpen} transaction={editing} onOpenChange={(open) => { setEditorOpen(open); if (!open) setEditing(undefined) }} />
      <TransactionDetails transaction={selected} currency={currency} onClose={() => setSelected(null)} onEdit={edit} />
      <ConfirmDialog open={!!deleting} title="Delete this transaction?" description={deleting ? `${deleting.description} will be removed from your records and financial summaries. This cannot be undone.` : ''} onCancel={() => setDeleting(null)} onConfirm={confirmDelete} />
    </>
  )
}
