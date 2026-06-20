import { Edit3, Tag, Trash2 } from 'lucide-react'
import { supportTags } from './tagModalData'

function TagPill({ tag }) {
  return (
    <span
      className="inline-flex h-[33px] items-center rounded-[18px] px-[12px] text-lg font-normal leading-[23px] text-white"
      style={{ backgroundColor: tag.color }}
    >
      {tag.label}
    </span>
  )
}

function ChooseTagModal({ isOpen, onCreateNew }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[70] bg-black/25">
      <section className="absolute left-[922px] top-[150px] h-[610px] w-[478px] rounded-[12px] bg-white px-[30px] pt-[30px] shadow-[0_4px_18px_rgba(0,0,0,0.18)]">
        <button
          type="button"
          onClick={onCreateNew}
          className="flex h-[51px] w-[195px] items-center justify-center gap-[10px] rounded-[8px] border border-[#1f0d19] bg-white text-lg font-semibold leading-[23px] text-[#160d14]"
        >
          <Tag size={29} strokeWidth={1.7} />
          Create New Tag
        </button>

        <div className="mt-[20px] h-px w-full bg-[#cfc7cc]" />

        <div className="mt-[19px] flex flex-col gap-[13px]">
          {supportTags.map((tag) => (
            <div key={tag.label} className="flex h-[35px] items-center">
              <div className="flex-1">
                <TagPill tag={tag} />
              </div>
              <button type="button" aria-label={`Edit ${tag.label}`} className="mr-[31px]">
                <Edit3 size={22} strokeWidth={1.6} />
              </button>
              <button type="button" aria-label={`Delete ${tag.label}`}>
                <Trash2 size={22} strokeWidth={1.6} />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ChooseTagModal
