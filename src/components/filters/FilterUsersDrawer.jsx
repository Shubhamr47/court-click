import { X } from 'lucide-react'
import FilterField from './FilterField'

const districtOptions = ['Thrissur', 'Kollam', 'Ernakulam', 'Kozhikode']
const courtOptions = ['District Court Thrissur', 'Court Complex, Kunnamkulam', 'District Court Kollam']
const productOptions = ['Judgement', 'Interim Order', 'Other']

function FilterUsersDrawer({ isOpen, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        aria-label="Close filter drawer"
        onClick={onClose}
        className={`absolute inset-0 bg-[#160d14]/35 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-[560px] flex-col bg-white shadow-[-10px_0_30px_rgba(22,13,20,0.16)] transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-users-title"
      >
        <header className="flex h-[88px] items-center justify-between border-b border-[#ded7dc] px-8">
          <h2 id="filter-users-title" className="text-2xl font-bold leading-[130%] text-[#11060c]">
            Filter Users
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#81787e] text-[#1f0d19] transition hover:bg-[#f9f9f9]"
          >
            <X size={22} strokeWidth={2} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-8">
          <div className="flex flex-col gap-6">
            <FilterField label="District" options={districtOptions} />
            <FilterField label="Court Establishment" options={courtOptions} />
            <FilterField label="Product" options={productOptions} />

            <label className="flex h-12 items-center gap-3 rounded-lg border border-[#ded7dc] bg-[#f9f9f9] px-4">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-[#81787e] accent-[#1f0d19]"
              />
              <span className="text-sm font-medium leading-[18px] text-[#160d14]">Test Users</span>
            </label>
          </div>
        </div>

        <footer className="flex h-[96px] items-center justify-end gap-4 border-t border-[#ded7dc] bg-white px-8">
          <button
            type="button"
            className="h-11 w-[136px] rounded-lg border border-[#1f0d19] bg-white text-sm font-semibold leading-[18px] text-[#1f0d19] transition hover:bg-[#f9f9f9]"
          >
            Reset Filter
          </button>
          <button
            type="button"
            className="h-11 w-[136px] rounded-lg border border-[#1f0d19] bg-[#1f0d19] text-sm font-semibold leading-[18px] text-white transition hover:bg-[#321429]"
          >
            Apply Filter
          </button>
        </footer>
      </aside>
    </div>
  )
}

export default FilterUsersDrawer
