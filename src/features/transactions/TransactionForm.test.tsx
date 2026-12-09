import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TransactionForm } from '@/features/transactions/TransactionForm'

describe('TransactionForm', () => {
  it('validates required values and submits parsed valid input', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<TransactionForm onCancel={vi.fn()} onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: 'Add transaction' }))
    expect(await screen.findByText('Add a description.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText('Description'), 'Groceries')
    await user.type(screen.getByLabelText('Amount'), '1.15')
    await user.clear(screen.getByLabelText('Date'))
    await user.type(screen.getByLabelText('Date'), '2025-01-15')
    await user.click(screen.getByRole('button', { name: 'Add transaction' }))

    await waitFor(() => expect(onSubmit.mock.calls[0]?.[0]).toEqual(expect.objectContaining({
        description: 'Groceries',
        amount: '1.15',
        type: 'expense',
        categoryId: 'food',
        date: '2025-01-15',
      })))
  })
})
