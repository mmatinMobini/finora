import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '@/app/AppShell'
import { RouteLoading } from '@/app/RouteLoading'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppShell />,
      HydrateFallback: RouteLoading,
      children: [
        {
          index: true,
          lazy: async () => {
            const { DashboardPage } = await import('@/features/dashboard/DashboardPage')
            return { Component: DashboardPage }
          },
        },
        {
          path: 'transactions',
          lazy: async () => {
            const { TransactionPage } = await import('@/features/transactions/TransactionPage')
            return { Component: TransactionPage }
          },
        },
        {
          path: 'budgets',
          lazy: async () => {
            const { BudgetsPage } = await import('@/features/budgets/BudgetsPage')
            return { Component: BudgetsPage }
          },
        },
        {
          path: 'goals',
          lazy: async () => {
            const { GoalsPage } = await import('@/features/goals/GoalsPage')
            return { Component: GoalsPage }
          },
        },
        {
          path: 'settings',
          lazy: async () => {
            const { SettingsPage } = await import('@/features/settings/SettingsPage')
            return { Component: SettingsPage }
          },
        },
        { path: '*', element: <Navigate to="/" replace /> },
      ],
    },
    {
      path: '/sign-in',
      lazy: async () => {
        const { AuthPage } = await import('@/features/auth/AuthPage')
        return { Component: () => <AuthPage mode="sign-in" /> }
      },
    },
    {
      path: '/sign-up',
      lazy: async () => {
        const { AuthPage } = await import('@/features/auth/AuthPage')
        return { Component: () => <AuthPage mode="sign-up" /> }
      },
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
)
