export default function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  newTab = false,               // <- new optional prop
}: {
  children: React.ReactNode
  href?: string
  onClick?: React.MouseEventHandler<HTMLButtonElement>
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'outline'
  className?: string
  newTab?: boolean              // <- add to prop types
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-3.5 py-2 text-sm font-medium transition-all " +
    "focus:outline-none focus:ring-2 focus:ring-offset-2"
  const v =
    variant === 'outline'
      ? "border border-[color:var(--tw-color-accent-800,#115e59)]/60 hover:bg-white/5 focus:ring-[color:var(--tw-color-accent-800,#115e59)]"
      : "bg-gradient-to-r from-accent-600 to-cyan-600 hover:from-accent-500 hover:to-cyan-500 text-white shadow-glow " +
        "hover:shadow-[0_0_0_1px_rgb(45_212_191/0.5),0_10px_40px_rgb(45_212_191/0.35)] focus:ring-accent-700"
  const cls = `${base} ${v} ${className}`

  if (href) {
    return (
      <a
        className={cls}
        href={href}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener noreferrer' : undefined} // security + performance
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  )
}
