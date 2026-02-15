interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  as?: 'button' | 'a'
  href?: string
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  as,
  href,
  ...props
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 px-6 py-3
    font-medium font-mono transition-all duration-200 cursor-pointer
    brutal-border dark:border-efd-fg`

  const variants = {
    primary: `bg-ef-green text-ef-bg font-semibold
      brutal-shadow-green dark:bg-efd-green dark:text-efd-bg
      dark:shadow-[4px_4px_0px_var(--color-efd-fg)]
      hover:translate-x-[2px] hover:translate-y-[2px]
      hover:shadow-[2px_2px_0px_var(--color-ef-green)]
      dark:hover:shadow-[2px_2px_0px_var(--color-efd-fg)]`,
    secondary: `bg-ef-bg-soft dark:bg-efd-bg-soft
      text-ef-fg-strong dark:text-efd-fg
      brutal-shadow dark:shadow-[4px_4px_0px_var(--color-efd-fg)]
      hover:translate-x-[2px] hover:translate-y-[2px]
      hover:shadow-[2px_2px_0px_var(--color-ef-fg-strong)]
      dark:hover:shadow-[2px_2px_0px_var(--color-efd-fg)]`,
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (as === 'a' && href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
