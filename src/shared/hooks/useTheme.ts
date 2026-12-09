import { useFinanceStore } from '@/data/store/finance-store'

export function useTheme() {
  const preferences = useFinanceStore((state) => state.data.preferences)
  const updatePreferences = useFinanceStore((state) => state.updatePreferences)
  return {
    theme: preferences.theme,
    toggleTheme: () =>
      updatePreferences({
        ...preferences,
        theme: preferences.theme === 'light' ? 'dark' : 'light',
      }),
  }
}
