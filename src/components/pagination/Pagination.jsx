import { ChevronLeft, ChevronRight } from 'lucide-react'

const pages = ['1', '2', '3', '4', '5']

function Pagination() {
  return (
    <nav className="absolute left-[810px] top-[870px] flex h-[30px] items-center text-sm font-bold leading-[17px] text-black">
      <ChevronLeft className="mr-[29px] text-[#818181]" size={22} strokeWidth={2} />

      {pages.map((page, index) => (
        <button
          key={page}
          type="button"
          className={`h-[30px] ${
            page === '1'
              ? 'w-[30px] rounded-[5px] bg-[#50223c] text-white'
              : 'ml-[29px] w-[10px] text-black'
          }`}
          style={index === 1 ? { marginLeft: '34px' } : undefined}
        >
          {page}
        </button>
      ))}

      <div className="ml-[31px] flex w-[32px] items-center justify-between">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d9d9d9]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#d9d9d9]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#d9d9d9]" />
      </div>

      <button type="button" className="ml-[30px] w-9 text-left">
        4810
      </button>
      <ChevronRight className="ml-[29px] text-[#818181]" size={22} strokeWidth={2} />

      <span className="ml-[43px]">Go to</span>
      <input
        aria-label="Go to page"
        className="ml-[13px] h-[30px] w-[65px] rounded-[9px] border border-[#b8b8b8] bg-[#f9f9f9] px-2 outline-none"
      />
      <span className="ml-[13px]">Page</span>
    </nav>
  )
}

export default Pagination
