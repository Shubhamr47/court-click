import { useState } from 'react'
import { ChevronDown, Plus, X } from 'lucide-react'

const personnel = [
  { id: 'shaman-1', name: 'Shaman' },
  { id: 'shaman-2', name: 'Shaman' },
  { id: 'shaman-3', name: 'Shaman' },
]

function ClerkAvatar() {
  return (
    <span className="relative h-[46px] w-[46px] overflow-hidden rounded-full bg-[#d8c1a3]">
      <span className="absolute left-[12px] top-[9px] h-6 w-6 rounded-full bg-[#3b2417]" />
      <span className="absolute left-[15px] top-[13px] h-[18px] w-[18px] rounded-full bg-[#bd7a46]" />
      <span className="absolute left-[9px] top-[28px] h-[20px] w-[28px] rounded-t-full bg-[#121212]" />
      <span className="absolute left-[19px] top-[22px] h-[3px] w-[3px] rounded-full bg-[#111]" />
      <span className="absolute left-[28px] top-[22px] h-[3px] w-[3px] rounded-full bg-[#111]" />
      <span className="absolute left-[21px] top-[29px] h-[5px] w-[10px] rounded-b-full bg-white" />
    </span>
  )
}

function AssignPersonnelModal({ isOpen, onClose, onAddNew }) {
  const [selectedClerk, setSelectedClerk] = useState('')

  if (!isOpen) {
    return null
  }

  const handleAssign = () => {
    console.log(selectedClerk)
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 pt-[7px]">
      <section className="relative h-[660px] w-[742px] rounded-[5px] bg-white px-[51px] pt-[72px] text-[#160d14] shadow-[0_4px_18px_rgba(0,0,0,0.18)]">
        <button
          type="button"
          onClick={onAddNew}
          className="absolute right-[87px] top-[23px] flex h-12 w-[122px] items-center justify-center gap-[10px] rounded-[5px] bg-[#5c1d42] text-lg font-semibold leading-[23px] text-white"
        >
          <Plus size={18} strokeWidth={3} className="rounded-[2px] bg-white text-[#5c1d42]" />
          Add New
        </button>

        <button
          type="button"
          aria-label="Close assign personnel"
          onClick={onClose}
          className="absolute right-[26px] top-[30px] flex h-10 w-10 items-center justify-center text-[#4f4f4f]"
        >
          <X size={31} strokeWidth={1.9} />
        </button>

        <h2 className="text-[28px] font-bold leading-[36px] text-[#11060c]">
          Assign Authorized Personnel
        </h2>
        <p className="mt-[7px] text-lg font-normal leading-[23px] text-[#818181]">
          Select the person who is authorized to collect CTC document.
        </p>

        <div className="mt-[31px] flex flex-col gap-[14px]">
          {personnel.map((person) => (
            <label key={person.id} className="flex h-[46px] items-center gap-[20px]">
              <input
                type="checkbox"
                checked={selectedClerk === person.id}
                onChange={() => setSelectedClerk(person.id)}
                className="h-[25px] w-[25px] rounded-[5px] border-2 border-[#7c6274] accent-[#5c1d42]"
              />
              <ClerkAvatar />
              <span className="text-lg font-normal leading-[23px] text-[#160d14]">{person.name}</span>
            </label>
          ))}
        </div>

        <div className="mt-[53px]">
          <h3 className="text-lg font-semibold leading-[23px] text-[#818181]">More Clerks</h3>
          <button
            type="button"
            className="mt-[13px] flex h-[64px] w-[599px] items-center justify-between rounded-[8px] border border-[#ded7dc] bg-[#f9f9f9] px-[20px] text-lg font-normal leading-[23px] text-[#bdbdbd]"
          >
            Choose Clerks
            <ChevronDown size={24} fill="#252525" strokeWidth={1.5} className="text-[#252525]" />
          </button>
        </div>

        <footer className="absolute bottom-[52px] right-[30px] flex items-center gap-[10px]">
          <button
            type="button"
            onClick={onClose}
            className="h-[52px] w-[138px] rounded-[28px] border border-[#5c1d42] bg-white text-lg font-semibold leading-[23px] text-[#5c1d42]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleAssign}
            className="h-[52px] w-[276px] rounded-[28px] bg-[#5c1d42] text-lg font-semibold leading-[23px] text-white"
          >
            Assign Personnel
          </button>
        </footer>
      </section>
    </div>
  )
}

export default AssignPersonnelModal
