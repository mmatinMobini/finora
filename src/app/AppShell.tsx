import { useEffect } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowLeftRight,
  BarChart3,
  LayoutDashboard,
  LogOut,
  Settings,
  Sparkles,
  Target,
  WalletCards,
} from 'lucide-react'
import { Toaster, toast } from 'sonner'
import { useFinanceStore } from '@/data/store/finance-store'
import { Button } from '@/shared/components/FormField'

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/budgets', label: 'Budgets', icon: WalletCards },
  { to: '/goals', label: 'Goals', icon: Target },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const data = useFinanceStore((state) => state.data)
  const initialized = useFinanceStore((state) => state.initialized)
  const notice = useFinanceStore((state) => state.notice)
  const persistenceError = useFinanceStore((state) => state.persistenceError)
  const auth = useFinanceStore((state) => state.auth)
  const hydrate = useFinanceStore((state) => state.hydrate)
  const setNotice = useFinanceStore((state) => state.setNotice)
  const signOutDemo = useFinanceStore((state) => state.signOutDemo)

  useEffect(() => {
    hydrate()
  }, [hydrate])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', data.preferences.theme === 'dark')
    document.documentElement.dataset.theme = data.preferences.theme
  }, [data.preferences.theme])

  useEffect(() => {
    if (notice) {
      toast.success(notice)
      setNotice(null)
    }
  }, [notice, setNotice])

  const currentLink = links.find((link) =>
    link.end ? location.pathname === link.to : location.pathname.startsWith(link.to),
  )

  if (!initialized) {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-muted-foreground">
        <p role="status">Opening your local finance space…</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-right" richColors closeButton />
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-border bg-surface px-5 py-6 lg:flex">
        <NavLink to="/" className="flex items-center gap-3 px-2" aria-label="Finora home">
          <span className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <BarChart3 className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-lg font-semibold tracking-tight">finora</span>
            <span className="block text-xs text-muted-foreground">Your money, in balance</span>
          </span>
        </NavLink>
        <div className="mt-10 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Workspace</div>
        <nav className="mt-3 space-y-1" aria-label="Main navigation">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-accent text-primary' : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground'
                }`
              }
            >
              <Icon className="size-[18px]" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl border border-border bg-surface-muted p-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Sparkles className="size-4 text-primary" aria-hidden="true" />
            A little more clarity
          </div>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Your financial picture stays on this device.
          </p>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Local-first</span>
            <span className="rounded-full bg-positive/10 px-2 py-1 font-medium text-positive">Private</span>
          </div>
        </div>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-xl">
          <div className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-4 sm:px-7 xl:px-10">
            <div className="flex items-center gap-3">
              <NavLink to="/" className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground lg:hidden" aria-label="Finora home">
                <BarChart3 className="size-5" aria-hidden="true" />
              </NavLink>
              <div>
                <p className="text-xs text-muted-foreground">Your finances</p>
                <h1 className="text-base font-semibold tracking-tight">{currentLink?.label ?? 'Overview'}</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground sm:inline-flex">
                <span className="mr-1.5 size-1.5 self-center rounded-full bg-positive" />
                Saved on this device
              </span>
              {auth.status === 'signed-in-demo' ? (
                <Button variant="ghost" className="min-h-9 px-2.5" onClick={() => { signOutDemo(); navigate('/sign-in') }} aria-label="Log out of demo">
                  <LogOut className="size-4" /> <span className="hidden sm:inline">Log out</span>
                </Button>
              ) : (
                <NavLink className="text-xs font-medium text-muted-foreground hover:text-primary" to="/sign-in">
                  Demo sign in
                </NavLink>
              )}
              <div className="grid size-9 place-items-center rounded-full bg-accent text-sm font-semibold text-primary" aria-label="Local profile">
                {(data.preferences.profile.displayName?.[0] ?? 'F').toUpperCase()}
              </div>
            </div>
          </div>
        </header>
        {persistenceError && (
          <div className="mx-auto mt-5 max-w-[1500px] px-4 sm:px-7 xl:px-10">
            <div className="flex flex-col gap-3 rounded-xl border border-negative/30 bg-negative/5 p-4 text-sm text-negative sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">Saved data needs attention</p>
                <p className="mt-1">{persistenceError} Your original data has not been changed.</p>
              </div>
              <Button variant="secondary" onClick={() => {
                if (window.confirm('Clear unreadable local data and start fresh? This cannot be undone.')) {
                  const result = useFinanceStore.getState().resetData()
                  if (!result.ok) toast.error(result.error)
                }
              }}>Clear local data</Button>
            </div>
          </div>
        )}
        <main className="mx-auto max-w-[1500px] px-4 pb-28 pt-7 sm:px-7 sm:pt-9 lg:pb-12 xl:px-10">
          <Outlet />
        </main>
      </div>

      <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-surface/95 px-1 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-xl lg:hidden">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex min-h-14 flex-col items-center justify-center gap-1 text-[10px] font-medium ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`
            }
          >
            <Icon aria-hidden="true" className="size-[18px]" />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
