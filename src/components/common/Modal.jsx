function Modal({ children, isOpen, title }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-6">
      <section className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
        {title ? <h2 className="text-lg font-semibold text-slate-950">{title}</h2> : null}
        <div className={title ? 'mt-4' : ''}>{children}</div>
      </section>
    </div>
  )
}

export default Modal
