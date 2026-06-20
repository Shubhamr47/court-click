function Input({ className = '', leftIcon: LeftIcon, ...props }) {
  return (
    <label className="relative block">
      {LeftIcon ? (
        <span className="pointer-events-none absolute left-4 top-1/2 flex -translate-y-1/2 text-slate-400">
          <LeftIcon size={18} strokeWidth={2.2} />
        </span>
      ) : null}
      <input
        className={`h-11 w-full rounded-lg border border-slate-200 bg-white text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-100 ${
          LeftIcon ? 'pl-11 pr-4' : 'px-4'
        } ${className}`}
        {...props}
      />
    </label>
  )
}

export default Input
