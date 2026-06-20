import { useState } from 'react'
import { ChevronDown, X } from 'lucide-react'

function AddClerkModal({ isOpen, onClose }) {
  const [clerkName, setClerkName] = useState('Gangadharan')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [clerkId, setClerkId] = useState('')

  if (!isOpen) {
    return null
  }

  const canSave = clerkName.trim() && phoneNumber.trim() && clerkId.trim()

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/40 pt-[4px]">
      <section className="relative h-[680px] w-[1362px] rounded-t-[5px] bg-[#f9f9f9] text-[#160d14] shadow-[0_4px_18px_rgba(0,0,0,0.18)]">
        <button
          type="button"
          aria-label="Close add clerk"
          onClick={onClose}
          className="absolute right-[26px] top-[27px] flex h-10 w-10 items-center justify-center text-[#4f4f4f]"
        >
          <X size={31} strokeWidth={1.9} />
        </button>

        <div className="px-[50px] pt-[58px]">
          <h2 className="text-[26px] font-bold leading-[34px] text-[#11060c]">Add Clerk</h2>
          <p className="mt-[8px] text-lg font-normal leading-[23px] text-[#818181]">
            Add a new authorized person by providing details
          </p>

          <div className="mt-[37px] grid grid-cols-[598px_598px] gap-x-[70px] gap-y-[29px]">
            <label className="flex flex-col gap-[13px]">
              <span className="text-lg font-medium leading-[23px] text-[#818181]">
                Clerk Name <span className="text-[#ef2f4f]">*</span>
              </span>
              <input
                value={clerkName}
                onChange={(event) => setClerkName(event.target.value)}
                className="h-[65px] rounded-[8px] border border-[#ded7dc] bg-[#f9f9f9] px-[20px] text-lg font-semibold leading-[23px] text-[#160d14] outline-none"
              />
            </label>

            <label className="flex flex-col gap-[13px]">
              <span className="text-lg font-medium leading-[23px] text-[#818181]">
                Phone Number <span className="text-[#ef2f4f]">*</span>
              </span>
              <span className="flex h-[65px] items-center rounded-[8px] border border-[#ded7dc] bg-[#f9f9f9] px-[19px]">
                <span className="flex items-center gap-[8px]">
                  <span className="relative h-[19px] w-[30px] overflow-hidden rounded-[1px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
                    <span className="block h-[6px] bg-[#ff9933]" />
                    <span className="block h-[7px] bg-white" />
                    <span className="block h-[6px] bg-[#138808]" />
                    <span className="absolute left-[12px] top-[7px] h-[5px] w-[5px] rounded-full border border-[#000080]" />
                  </span>
                  <span className="flex items-center text-lg font-normal leading-[23px] text-[#5e575c]">
                    +91
                    <ChevronDown size={15} strokeWidth={1.5} className="ml-[2px]" />
                  </span>
                </span>
                <input
                  value={phoneNumber}
                  onChange={(event) => setPhoneNumber(event.target.value)}
                  aria-label="Phone Number"
                  className="ml-[12px] h-full flex-1 bg-transparent text-lg font-normal leading-[23px] text-[#160d14] outline-none"
                />
              </span>
            </label>

            <label className="flex flex-col gap-[13px]">
              <span className="text-lg font-medium leading-[23px] text-[#818181]">
                Clerk ID <span className="text-[#ef2f4f]">*</span>
              </span>
              <input
                value={clerkId}
                onChange={(event) => setClerkId(event.target.value)}
                placeholder="Enter Clerk ID"
                className="h-[65px] rounded-[8px] border border-[#ded7dc] bg-[#f9f9f9] px-[20px] text-lg font-normal leading-[23px] text-[#160d14] outline-none placeholder:text-[#bdbdbd]"
              />
            </label>
          </div>
        </div>

        <footer className="absolute bottom-0 left-0 flex h-[132px] w-full items-center justify-end gap-[10px] bg-white px-[26px]">
          <button
            type="button"
            onClick={onClose}
            className="h-[52px] w-[138px] rounded-[28px] border border-[#5c1d42] bg-white text-lg font-semibold leading-[23px] text-[#5c1d42]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!canSave}
            className={`h-[52px] w-[276px] rounded-[28px] text-lg font-semibold leading-[23px] text-white ${
              canSave ? 'bg-[#5c1d42]' : 'bg-[#b7b7b7]'
            }`}
          >
            Add &amp; Save
          </button>
        </footer>
      </section>
    </div>
  )
}

export default AddClerkModal
