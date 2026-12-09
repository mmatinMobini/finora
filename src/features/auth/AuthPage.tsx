import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { BarChart3, Eye, EyeOff, ShieldAlert } from 'lucide-react'
import { useFinanceStore } from '@/data/store/finance-store'
import { Button, FormField, Input } from '@/shared/components/FormField'
import { FeedbackState } from '@/shared/components/FeedbackState'

const authSchema = z.object({
  email: z.email('Enter a valid email address.'),
  password: z.string().min(8, 'Use at least 8 characters for this demo form.'),
  displayName: z.string().trim().max(80).optional(),
})

type AuthValues = z.output<typeof authSchema>

export function AuthPage({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const signInDemo = useFinanceStore((state) => state.signInDemo)
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const isSignUp = mode === 'sign-up'
  const form = useForm<z.input<typeof authSchema>, unknown, AuthValues>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '', displayName: '' },
  })

  function submit(values: AuthValues) {
    if (isSignUp && !values.displayName?.trim()) {
      form.setError('displayName', { message: 'Add your name.' })
      return
    }
    signInDemo(values.displayName)
    navigate('/', { replace: true })
  }

  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1fr_1fr]">
      <section className="hidden flex-col justify-between overflow-hidden bg-[#253a30] p-12 text-white lg:flex xl:p-16">
        <Link to="/" className="flex items-center gap-3 text-xl font-semibold"><span className="grid size-10 place-items-center rounded-xl bg-white/10"><BarChart3 className="size-5" /></span>finora</Link>
        <div className="relative max-w-lg">
          <div className="absolute -right-20 -top-24 size-72 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-8 size-52 rounded-full border border-white/10" />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b8d4c2]">A gentler way to see it</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">Feel closer to your financial picture.</h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/70">Thoughtful tools for the small everyday choices that shape a bigger future.</p>
        </div>
        <p className="text-xs text-white/50">Finora portfolio demonstration · Data stays on this device</p>
      </section>
      <section className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold lg:hidden"><span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><BarChart3 className="size-4" /></span>finora</Link>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">Welcome to Finora</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">{isSignUp ? 'Create your demo profile' : 'Sign in to your demo'}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{isSignUp ? 'Set up a local demonstration profile.' : 'Use any valid email and an 8-character password.'}</p>
          <div className="mt-5"><FeedbackState kind="info">This is a frontend-only demo. It does not create an account or secure your local financial data.</FeedbackState></div>
          <form className="mt-6 space-y-4" noValidate onSubmit={form.handleSubmit(submit)}>
            {isSignUp && <FormField id="auth-name" label="Your name" error={form.formState.errors.displayName?.message}><Input id="auth-name" autoComplete="name" placeholder="Alex Morgan" {...form.register('displayName')} /></FormField>}
            <FormField id="auth-email" label="Email" error={form.formState.errors.email?.message}><Input id="auth-email" type="email" autoComplete="email" placeholder="you@example.com" {...form.register('email')} /></FormField>
            <FormField id="auth-password" label="Password" error={form.formState.errors.password?.message}>
              <span className="relative block">
                <Input id="auth-password" type={showPassword ? 'text' : 'password'} autoComplete={isSignUp ? 'new-password' : 'current-password'} placeholder="At least 8 characters" className="pr-11" {...form.register('password')} />
                <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-muted-foreground hover:bg-surface-muted" onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button>
              </span>
            </FormField>
            <Button className="mt-2 w-full" type="submit">{isSignUp ? 'Continue with demo' : 'Sign in to demo'}</Button>
          </form>
          <p className="mt-5 text-center text-sm text-muted-foreground">
            {isSignUp ? 'Already have a demo profile?' : 'New to the demo?'}{' '}
            <Link className="font-medium text-primary hover:underline" to={isSignUp ? '/sign-in' : '/sign-up'}>{isSignUp ? 'Sign in' : 'Create profile'}</Link>
          </p>
          <p className="mt-8 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground"><ShieldAlert className="size-3.5" /> No server authentication or account security is provided.</p>
        </div>
      </section>
    </main>
  )
}
