import { useState } from 'react'
import { supportTags } from './tagModalData'

function TagsQuickFilterModal({ isOpen, onClose }) {
  const [selectedTags, setSelectedTags] = useState(['Add Case'])

  if (!isOpen) {
    return null
  }

  const toggleTag = (label) => {
    setSelectedTags((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label],
    )
  }

  return (
    <div className="fixed inset-0 z-[70] bg-[#1f1f1f]">
      <section className="absolute left-[34px] top-[45px] h-[344px] w-[277px] rounded-[7px] bg-white px-[18px] pt-[17px]">
        <div className="flex flex-col gap-[9px]">
          {supportTags.map((tag) => (
            <label key={tag.label} className="flex h-[18px] items-center gap-[13px]">
              <input
                type="checkbox"
                checked={selectedTags.includes(tag.label)}
                onChange={() => toggleTag(tag.label)}
                className="h-[14px] w-[14px] rounded-[2px] border border-[#7c6274] accent-[#7c6274]"
              />
              <span
                className="inline-flex h-[18px] items-center rounded-[10px] px-[8px] text-[11px] font-normal leading-[14px] text-white"
                style={{ backgroundColor: tag.color }}
              >
                {tag.label}
              </span>
            </label>
          ))}
        </div>

        <footer className="absolute bottom-[12px] right-[17px] flex items-center gap-[7px]">
          <button
            type="button"
            onClick={() => {
              setSelectedTags([])
              onClose()
            }}
            className="h-[31px] w-[81px] rounded-[18px] border border-[#5c1d42] bg-white text-[11px] font-semibold leading-[14px] text-[#5c1d42]"
          >
            Reset Filter
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-[31px] w-[80px] rounded-[18px] bg-[#5c1d42] text-[11px] font-semibold leading-[14px] text-white"
          >
            Apply
          </button>
        </footer>
      </section>
    </div>
  )
}

export default TagsQuickFilterModal
