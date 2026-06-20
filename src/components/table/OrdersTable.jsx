import { CalendarDays, ChevronsUpDown } from 'lucide-react'
import TableRow from './TableRow'

const columns = [
  { label: '#', width: '70px', className: 'text-center' },
  { label: 'USER INFO', width: '180px' },
  { label: 'COURT COMPLEX', width: '140px' },
  { label: 'PRODUCTS', width: '113px' },
  { label: 'ORDER DATE', width: '125px', icon: CalendarDays },
  { label: 'STATUS', width: '165px', icon: ChevronsUpDown },
  { label: 'ORDER DETAILS/\nE-SIGN', width: '140px' },
  { label: 'TAGS / NOTE', width: '222px', icon: ChevronsUpDown },
  { label: 'CLERK', width: '108px', icon: ChevronsUpDown },
]

function OrdersTable({
  orders,
  onViewOrder,
  onESignOrder,
  onAssignOrder,
  onChooseTag,
  onShareOrder,
  onTagsQuickFilter,
  onProductFilter,
}) {
  return (
    <section className="absolute left-[145px] top-[174px] h-[479px] w-[1263px] overflow-hidden rounded-l-2xl border border-[#ded7dc] bg-[#f9f9f9]">
      <table className="w-[1263px] table-fixed border-collapse">
        <thead>
          <tr className="h-14 bg-[#e7e7e7]">
            {columns.map((column) => {
              const Icon = column.icon

              return (
                <th
                  key={column.label}
                  className={`border-r border-[#dedede] px-[15px] text-left align-middle text-xs font-bold leading-[130%] text-[#818181] last:border-r-0 ${column.className || ''}`}
                  style={{ width: column.width }}
                >
                  <span className="inline-flex items-center gap-1 whitespace-pre-line">
                    {column.label === 'PRODUCTS' ? (
                      <button type="button" onClick={onProductFilter} className="text-left">
                        {column.label}
                      </button>
                    ) : (
                      column.label
                    )}
                    {Icon ? (
                      <button
                        type="button"
                        onClick={column.label === 'TAGS / NOTE' ? onTagsQuickFilter : undefined}
                        className="flex h-5 w-5 items-center justify-center rounded border border-[#1f0d19] text-[#1f0d19]"
                      >
                        <Icon size={16} strokeWidth={1.7} />
                      </button>
                    ) : null}
                  </span>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <TableRow
              key={order.index}
              order={order}
              onViewOrder={onViewOrder}
              onESignOrder={onESignOrder}
              onAssignOrder={onAssignOrder}
              onChooseTag={onChooseTag}
              onShareOrder={() => onShareOrder(order)}
            />
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default OrdersTable
