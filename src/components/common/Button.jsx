function Button({
  children,
  className = '',
  icon: Icon,
  iconOnly = false,
  variant = 'secondary',
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'border-slate-950 bg-slate-950 text-white hover:bg-slate-800',
    secondary: 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
    ghost: 'border-transparent bg-transparent text-slate-600 hover:bg-slate-100',
  }

  return (
    <button
      type={type}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-slate-300 ${variants[variant]} ${
        iconOnly ? 'w-11 px-0' : ''
      } ${className}`}
      {...props}
    >
      {Icon ? <Icon size={18} strokeWidth={2.2} /> : null}
      {iconOnly ? <span className="sr-only">{children}</span> : children}
    </button>
  )
}

export default Button
