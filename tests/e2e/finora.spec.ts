import { expect, test } from '@playwright/test'

test('creates a transaction and restores it after a page reload', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Transactions' }).first().click()
  await page.getByRole('button', { name: 'Add transaction' }).first().click()

  await page.getByLabel('Description').fill('Groceries')
  await page.getByLabel('Amount').fill('45.50')
  await page.getByLabel('Date').fill('2025-01-15')
  await page.getByRole('button', { name: 'Add transaction' }).last().click()

  await expect(page.getByRole('button', { name: 'Groceries', exact: true }).first()).toBeVisible()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Groceries', exact: true }).first()).toBeVisible()
})
