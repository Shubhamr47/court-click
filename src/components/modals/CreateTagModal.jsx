import { useState } from 'react'
import { X } from 'lucide-react'
import { tagColors } from './tagModalData'

function CreateTagModal({ isOpen, onClose }) {
  const [tagName, setTagName] = useState('')
  const [selectedColor, setSelectedColor] = useState(tagColors[0])

  if (!isOpen) {
    return null
  }

  const canAdd = tagName.trim().length > 0

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-[#1f1f1f] pt-[32px]">
      <section className="relative h-[382px] w-[432px] rounded-[4px] bg-white text-[#160d14]">
        <button
          type="button"
          aria-label="Close create tag"
          onClick={onClose}
          className="absolute right-[12px] top-[12px] flex h-7 w-7 items-center justify-center text-[#4f4f4f]"
        >
          <X size={22} strokeWidth={2} />
        </button>

        <div className="px-[29px] pt-[40px]">
          <h2 className="text-base font-bold leading-[21px] text-[#160d14]">Support Tags</h2>
          <p className="mt-[5px] text-[11px] font-normal leading-[14px] text-[#818181]">
            Create new tags here
          </p>

          <label className="mt-[27px] flex flex-col gap-[6px]">
            <span className="text-[11px] font-semibold leading-[14px] text-[#818181]">
              New Tag Name
            </span>
            <input
              value={tagName}
              onChange={(event) => setTagName(event.target.value)}
              placeholder="Enter Tag Name"
              className="h-[38px] w-[219px] rounded-[6px] border border-[#ded7dc] bg-[#f9f9f9] px-[12px] text-[12px] leading-[16px] text-[#160d14] outline-none placeholder:text-[#bdbdbd]"
            />
          </label>

          <button
            type="button"
            className="mt-[16px] text-[10px] font-normal leading-[13px] text-[#2f6f90] underline"
          >
            Choose Tag Color
          </button>

          <div className="mt-[8px] flex gap-[12px]">
            {tagColors.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`Choose ${color}`}
                onClick={() => setSelectedColor(color)}
                className={`h-[22px] w-[22px] rounded-full ${
                  selectedColor === color ? 'ring-2 ring-[#1f0d19] ring-offset-2' : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        <div className="mt-[22px] h-px w-full bg-[#ded7dc]" />

        <div className="px-[29px] pt-[12px]">
          <p className="text-[10px] font-semibold leading-[13px] text-[#818181]">Preview</p>
          {canAdd ? (
            <span
              className="mt-[12px] inline-flex h-[24px] items-center rounded-[14px] px-[10px] text-[12px] text-white"
              style={{ backgroundColor: selectedColor }}
            >
              {tagName}
            </span>
          ) : null}
        </div>

        <footer className="absolute bottom-[28px] right-[18px] flex items-center gap-[7px]">
          <button
            type="button"
            onClick={onClose}
            className="h-[31px] w-[80px] rounded-[18px] border border-[#5c1d42] bg-white text-[11px] font-semibold leading-[14px] text-[#5c1d42]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canAdd}
            className={`h-[31px] w-[160px] rounded-[18px] text-[11px] font-semibold leading-[14px] text-white ${
              canAdd ? 'bg-[#5c1d42]' : 'bg-[#b7b7b7]'
            }`}
          >
            Add Tag
          </button>
        </footer>
      </section>
    </div>
  )
}

export default CreateTagModal
