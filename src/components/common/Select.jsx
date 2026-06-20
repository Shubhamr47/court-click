function Select({ children, className = '', ...props }) {
  return (
    <select
      className={`h-11 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-slate-300 focus:ring-2 focus:ring-slate-100 ${className}`}
      {...props}
    >
      {children}
    </select>
  )
}

export default Select
