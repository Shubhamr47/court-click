import {
  ChevronDown,
  Copy,
  Edit3,
  Eye,
  FilePenLine,
  Share2,
  Trash2,
  UserRoundPlus,
} from 'lucide-react'
import { tags } from '../../data/orders'

const statusClasses = {
  red: 'border-[#ef2f4f] text-[#ef2f4f]',
  green: 'border-[#24963b] text-[#24963b]',
  yellow: 'border-[#e3ad00] text-[#e3ad00]',
}

function StatusPill({ label, tone }) {
  return (
    <span
      className={`inline-flex h-[26px] items-center rounded-[14px] border px-2 text-xs font-semibold ${statusClasses[tone]}`}
    >
      {label}
    </span>
  )
}

function TagChip({ tag }) {
  return (
    <span
      className={`relative inline-flex h-[25px] items-center whitespace-nowrap rounded-[14px] px-[9px] text-[12px] leading-none ${tag.className}`}
    >
      {tag.label}
      <span className="absolute -right-[3px] -top-[3px] flex h-[10px] w-[10px] items-center justify-center rounded-full bg-[#1f0d19] text-[8px] leading-none text-white">
        x
      </span>
    </span>
  )
}

function AssignButton({ tone, onClick }) {
  const color = tone === 'muted' ? 'bg-[#898989]' : 'bg-[#5c1d42]'

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-8 w-[84px] items-center justify-center gap-[5px] rounded-[5px] text-xs font-semibold text-white ${color}`}
    >
      <UserRoundPlus size={17} strokeWidth={1.4} />
      Assign
    </button>
  )
}

function TableRow({
  order,
  onViewOrder,
  onESignOrder,
  onAssignOrder,
  onChooseTag,
  onShareOrder,
}) {
  return (
    <tr className="h-[141px] border-t border-[#ded7dc] bg-[#f9f9f9] align-top text-[#160d14]">
      <td className="w-[70px] border-r border-[#e5e0e3] pt-[21px] text-center text-sm font-medium text-[#818181]">
        {order.index}
      </td>

      <td className="w-[180px] border-r border-[#e5e0e3] px-[15px] pt-[20px]">
        <p className="text-sm font-semibold leading-[18px]">{order.userName}</p>
        <div className="mt-[6px] flex items-center gap-2 text-[13px] leading-[17px] text-[#818181]">
          <span>{order.phone}</span>
          <Copy size={17} strokeWidth={1.5} className="text-[#1f0d19]" />
        </div>
        <p className="mt-[5px] text-[13px] leading-[17px] text-[#818181]">{order.orderNumber}</p>
        <button
          type="button"
          className="mt-[6px] inline-flex h-[29px] items-center gap-[5px] rounded-[5px] bg-[#dedede] px-[9px] text-[13px] font-medium text-[#1f0d19]"
        >
          <Copy size={17} strokeWidth={1.5} />
          Copy Address
        </button>
      </td>

      <td className="w-[140px] border-r border-[#e5e0e3] px-[15px] pt-[20px]">
        <p className="text-sm font-semibold leading-[18px]">{order.courtName}</p>
        <p className="mt-[11px] text-[13px] leading-[17px] text-[#818181]">{order.courtPlace}</p>
      </td>

      <td className="w-[113px] border-r border-[#e5e0e3] px-[15px] pt-[20px]">
        <p className="text-sm font-semibold leading-[18px]">{order.productTitle}</p>
        {order.productDescription ? (
          <p className="text-[13px] leading-[18px] text-[#818181]">{order.productDescription}</p>
        ) : null}
        <p className="mt-[3px] text-[13px] leading-[17px] text-[#818181]">{order.productMeta}</p>
      </td>

      <td className="w-[125px] border-r border-[#e5e0e3] px-[15px] pt-[20px]">
        <p className="text-sm font-semibold leading-[18px]">{order.date}</p>
        <p className="text-[13px] leading-[17px] text-[#818181]">{order.time}</p>
        {order.elapsedPrefix ? (
          <p className="mt-[6px] text-[13px] leading-[18px] text-[#818181]">
            <span className="font-semibold text-[#e36c4e]">{order.elapsedPrefix}</span>{' '}
            {order.elapsedText}
          </p>
        ) : null}
      </td>

      <td className="w-[165px] border-r border-[#e5e0e3] px-[15px] pt-[23px]">
        <button
          type="button"
          className="flex h-10 w-[133px] items-center justify-between rounded-[6px] border border-[#e1e1e1] px-[10px] text-[13px] text-[#c0c0c0]"
        >
          Update status
          <ChevronDown size={17} className="text-[#252525]" />
        </button>
        <div className="mt-[15px]">
          <StatusPill label={order.status} tone={order.statusTone} />
        </div>
      </td>

      <td className="w-[140px] border-r border-[#e5e0e3] px-[15px] pt-[23px]">
        <button
          type="button"
          onClick={onViewOrder}
          className="flex h-8 w-[107px] items-center justify-center rounded-[6px] border border-[#e1e1e1] text-sm font-semibold"
        >
          View
        </button>
        <button
          type="button"
          onClick={onESignOrder}
          className="mt-4 flex h-8 w-[107px] items-center justify-center gap-[5px] rounded-[6px] border border-[#e1e1e1] text-sm font-semibold"
        >
          <Eye size={18} strokeWidth={1.6} />
          E-sign
        </button>
      </td>

      <td className="w-[222px] border-r border-[#e5e0e3] px-[15px] pt-[23px]">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onChooseTag}
            className="flex h-10 w-[133px] items-center justify-between rounded-[6px] border border-[#e1e1e1] px-[10px] text-[13px] text-[#bdbdbd]"
          >
            Choose Tag
            <ChevronDown size={17} className="text-[#252525]" />
          </button>
          <button
            type="button"
            aria-label="Edit note"
            className="flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#e1e1e1] text-[#612442]"
          >
            <FilePenLine size={19} strokeWidth={1.5} />
          </button>
        </div>
        <div className="mt-[5px] flex flex-wrap gap-x-[5px] gap-y-[4px]">
          {tags.map((tag) => (
            <TagChip key={tag.label} tag={tag} />
          ))}
        </div>
      </td>

      <td className="w-[108px] px-[15px] pt-[20px]">
        {order.assigned ? (
          <>
            <p className="text-sm font-semibold leading-[18px]">{order.clerk}</p>
            <div className="mt-[15px] flex items-center justify-between">
              <button type="button" aria-label="Edit clerk">
                <Edit3 size={19} strokeWidth={1.6} />
              </button>
              <button type="button" aria-label="Delete clerk">
                <Trash2 size={18} strokeWidth={1.6} />
              </button>
              <button type="button" aria-label="Share clerk" onClick={onShareOrder}>
                <Share2 size={19} strokeWidth={1.6} />
              </button>
            </div>
          </>
        ) : (
          <div className="pt-[4px]">
            <AssignButton tone={order.assignTone} onClick={onAssignOrder} />
          </div>
        )}
      </td>
    </tr>
  )
}

export default TableRow
