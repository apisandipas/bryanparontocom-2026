interface GlassCardProps {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'article' | 'section'
  shadow?: 'default' | 'green' | 'orange' | 'aqua' | 'purple' | 'blue'
}

const shadowMap = {
  default: 'brutal-shadow dark:shadow-[4px_4px_0px_var(--color-efd-fg)]',
  green: 'brutal-shadow-green dark:shadow-[4px_4px_0px_var(--color-efd-green)]',
  orange: 'brutal-shadow-orange dark:shadow-[4px_4px_0px_var(--color-efd-orange)]',
  aqua: 'brutal-shadow-aqua dark:shadow-[4px_4px_0px_var(--color-efd-aqua)]',
  purple: 'brutal-shadow-purple dark:shadow-[4px_4px_0px_var(--color-efd-purple)]',
  blue: 'brutal-shadow-blue dark:shadow-[4px_4px_0px_var(--color-efd-blue)]',
}

export function GlassCard({
  children,
  className = '',
  as: Tag = 'div',
  shadow = 'default',
}: GlassCardProps) {
  return (
    <Tag
      className={`brutal-border dark:border-efd-fg p-6
        bg-ef-bg-soft dark:bg-efd-bg-soft
        ${shadowMap[shadow]}
        transition-all duration-200
        hover:translate-x-[2px] hover:translate-y-[2px]
        hover:shadow-[2px_2px_0px_var(--color-ef-fg-strong)]
        dark:hover:shadow-[2px_2px_0px_var(--color-efd-fg)]
        ${className}`}
    >
      {children}
    </Tag>
  )
}
