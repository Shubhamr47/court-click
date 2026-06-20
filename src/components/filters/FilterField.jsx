import { ChevronDown } from 'lucide-react'

function FilterField({ label, options }) {
  return (
    <label className="flex w-full flex-col gap-2">
      <span className="text-sm font-medium leading-[18px] text-[#160d14]">{label}</span>
      <span className="relative block">
        <select
          defaultValue=""
          className="h-12 w-full appearance-none rounded-lg border border-[#ded7dc] bg-[#f9f9f9] px-4 pr-11 text-sm font-normal leading-[18px] text-[#818181] outline-none transition focus:border-[#1f0d19]"
        >
          <option value="" disabled>
            Select {label}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          size={20}
          strokeWidth={1.8}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#252525]"
        />
      </span>
    </label>
  )
}

export default FilterField
