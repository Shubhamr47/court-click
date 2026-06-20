import { Search, Share, SlidersHorizontal } from 'lucide-react'

function Header() {
  return (
    <>
      <div className="absolute left-[145px] top-8 flex h-[41px] w-[334px] flex-col gap-1.5">
        <h1 className="h-[17px] text-2xl font-bold leading-[130%] text-[#11060c]">
          Certified True Copy (47834)
        </h1>
        <p className="h-[18px] text-sm font-normal leading-[130%] text-[#818181]">
          Manage Your CTC Orders Here
        </p>
      </div>

      <button
        type="button"
        aria-label="Export"
        className="absolute left-[1025px] top-8 flex h-10 w-10 items-center justify-center rounded-lg border border-[#1f0d19] text-[#1f0d19]"
      >
        <Share size={24} strokeWidth={2} />
      </button>

      <button
        type="button"
        aria-label="Filters"
        className="absolute left-[1081px] top-8 flex h-10 w-10 items-center justify-center rounded-lg border border-[#1f0d19] text-[#1f0d19]"
      >
        <SlidersHorizontal size={25} strokeWidth={2.2} />
      </button>

      <label className="absolute left-[1137px] top-8 flex h-10 w-[271px] items-center justify-between rounded-lg bg-[#eeeeee] px-4">
        <span className="text-sm leading-[17px] text-[#818181] opacity-50">Search</span>
        <Search size={24} strokeWidth={1.5} className="text-[#818181]" />
      </label>
    </>
  )
}

export default Header
