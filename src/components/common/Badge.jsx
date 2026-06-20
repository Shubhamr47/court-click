const variants = {
  approved: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  pending: 'bg-amber-50 text-amber-700 ring-amber-100',
  rejected: 'bg-rose-50 text-rose-700 ring-rose-100',
  default: 'bg-slate-100 text-slate-700 ring-slate-200',
}

function Badge({ children, variant = 'default' }) {
  return (
    <span
      className={`inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold ring-1 ring-inset ${variants[variant]}`}
    >
      {children}
    </span>
  )
}

export default Badge
