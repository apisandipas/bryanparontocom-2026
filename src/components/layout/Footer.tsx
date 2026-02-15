import { Github, Linkedin, Twitter } from 'lucide-react'

const socialLinks = [
  { href: 'https://github.com/bparonto', icon: Github, label: 'GitHub' },
  { href: 'https://linkedin.com/in/bryanparonto', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://x.com/bryanparonto', icon: Twitter, label: 'X' },
]

export function Footer() {
  return (
    <footer className="border-t-3 border-ef-fg-strong dark:border-efd-fg py-8 px-6
      bg-ef-bg-soft dark:bg-efd-bg-soft">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-ef-fg dark:text-efd-fg font-mono">
          &copy; {new Date().getFullYear()} Bryan Paronto.{' '}
          <span className="cursive text-ef-green dark:text-efd-green">All rights reserved.</span>
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 brutal-border dark:border-efd-fg
                bg-ef-bg dark:bg-efd-bg
                text-ef-fg dark:text-efd-fg
                hover:bg-ef-green hover:text-ef-bg
                dark:hover:bg-efd-green dark:hover:text-efd-bg
                transition-all duration-200"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
