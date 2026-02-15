import { Link } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { ThemeToggle } from '../ui/ThemeToggle'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/blog', label: 'Blog' },
  { to: '/', label: 'Contact', hash: '#contact' },
] as const

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="fixed top-4 left-4 right-4 z-50
      bg-ef-bg dark:bg-efd-bg
      brutal-border dark:border-efd-fg
      brutal-shadow dark:shadow-[4px_4px_0px_var(--color-efd-fg)]">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="text-lg font-bold font-mono
            text-ef-fg-strong dark:text-efd-fg-strong no-underline
            hover:text-ef-green dark:hover:text-efd-green
            transition-colors duration-200"
        >
          ~/bryan_paronto
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={('hash' in link ? link.hash : undefined) as string}
              className="text-sm font-medium font-mono
                text-ef-fg dark:text-efd-fg
                hover:text-ef-green dark:hover:text-efd-green
                transition-colors duration-200 no-underline
                border-b-2 border-transparent
                hover:border-ef-green dark:hover:border-efd-green"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="p-2 cursor-pointer brutal-border dark:border-efd-fg
              bg-ef-bg-soft dark:bg-efd-bg-soft"
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-ef-fg-strong dark:text-efd-fg" />
            ) : (
              <Menu className="w-5 h-5 text-ef-fg-strong dark:text-efd-fg" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3
          border-t-3 border-ef-fg-strong dark:border-efd-fg">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={('hash' in link ? link.hash : undefined) as string}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium font-mono py-2
                text-ef-fg dark:text-efd-fg
                hover:text-ef-green dark:hover:text-efd-green
                transition-colors duration-200 no-underline"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
