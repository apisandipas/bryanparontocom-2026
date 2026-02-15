import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../lib/theme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      className="p-2 brutal-border dark:border-efd-fg
        bg-ef-bg-soft dark:bg-efd-bg-soft
        brutal-shadow dark:shadow-[4px_4px_0px_var(--color-efd-fg)]
        transition-all duration-200 cursor-pointer
        hover:translate-x-[2px] hover:translate-y-[2px]
        hover:shadow-[2px_2px_0px_var(--color-ef-fg-strong)]
        dark:hover:shadow-[2px_2px_0px_var(--color-efd-fg)]"
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5 text-ef-fg-strong" />
      ) : (
        <Sun className="w-5 h-5 text-efd-yellow" />
      )}
    </button>
  )
}
