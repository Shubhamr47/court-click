import { useState } from 'react'
import { ChevronDown, Plus } from 'lucide-react'
import FilterUsersDrawer from '../components/filters/FilterUsersDrawer'
import Header from '../components/header/Header'
import AddClerkModal from '../components/modals/AddClerkModal'
import AssignPersonnelModal from '../components/modals/AssignPersonnelModal'
import ChooseTagModal from '../components/modals/ChooseTagModal'
import CreateTagModal from '../components/modals/CreateTagModal'
import OrderDetailsModal from '../components/modals/OrderDetailsModal'
import ProductFilterModal from '../components/modals/ProductFilterModal'
import ShareClerkModal from '../components/modals/ShareClerkModal'
import TagsQuickFilterModal from '../components/modals/TagsQuickFilterModal'
import Pagination from '../components/pagination/Pagination'
import Sidebar from '../components/sidebar/Sidebar'
import OrdersTable from '../components/table/OrdersTable'
import { orders } from '../data/orders'

const tabs = [
  { label: 'Orders', count: 121, active: true },
  { label: 'Clerks', count: 40, add: true },
  { label: 'Courts', count: 32 },
  { label: 'Districts', count: 14 },
  { label: 'Eligible Users', count: 11 },
]

function Dashboard() {
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false)
  const [orderDetailsInitialTab, setOrderDetailsInitialTab] = useState('caseDetails')
  const [isAssignOpen, setIsAssignOpen] = useState(false)
  const [isAddClerkOpen, setIsAddClerkOpen] = useState(false)
  const [isChooseTagOpen, setIsChooseTagOpen] = useState(false)
  const [isCreateTagOpen, setIsCreateTagOpen] = useState(false)
  const [isTagsQuickFilterOpen, setIsTagsQuickFilterOpen] = useState(false)
  const [isProductFilterOpen, setIsProductFilterOpen] = useState(false)
  const [shareOrder, setShareOrder] = useState(null)

  return (
    <div className="relative h-[920px] min-w-[1440px] overflow-hidden bg-[#f5f5f5] text-[#160d14]">
      <Sidebar />

      <main className="relative h-[920px] w-[1440px]">
        <Header />

        <button
          type="button"
          aria-label="Open filters"
          onClick={() => setIsFilterOpen(true)}
          className="absolute left-[1081px] top-8 z-10 h-10 w-10 rounded-lg"
        />

        <div className="absolute left-[145px] top-[108px] flex h-10 w-[594px] items-center rounded-[32px] bg-[#1f0d19] px-[6px]">
          {tabs.map((tab) => (
            <button
              key={tab.label}
              type="button"
              className={`flex h-7 items-center justify-center whitespace-nowrap rounded-2xl text-sm leading-[18px] ${
                tab.active
                  ? 'w-[100px] bg-[#f9f9f9] font-semibold text-[#1f0d19]'
                  : 'font-normal text-[#f9f9f9]'
              } ${
                tab.label === 'Clerks'
                  ? 'ml-[6px] w-[109px]'
                  : tab.label === 'Courts'
                    ? 'w-[102px]'
                    : tab.label === 'Districts'
                      ? 'w-[110px]'
                      : tab.active
                        ? ''
                        : 'w-[155px]'
              }`}
            >
              {tab.label} ({tab.count})
              {tab.add ? (
                <span className="ml-[3px] flex h-[15px] w-[15px] items-center justify-center rounded-[2px] bg-[#f9f9f9] text-[#1f0d19]">
                  <Plus size={13} strokeWidth={2.5} />
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="absolute left-[1296px] top-[108px] flex h-10 w-28 items-center justify-between rounded-lg border border-[#81787e] bg-[#f9f9f9] px-2 text-left"
        >
          <span className="flex flex-col">
            <span className="text-[11px] leading-[13px] text-[#5e575c]">Types</span>
            <span className="text-sm font-medium leading-[17px] text-[#160d14]">ORDERS</span>
          </span>
          <ChevronDown size={18} fill="#252525" strokeWidth={1.5} />
        </button>

        <OrdersTable
          orders={orders}
          onViewOrder={() => {
            setOrderDetailsInitialTab('caseDetails')
            setIsOrderDetailsOpen(true)
          }}
          onESignOrder={() => {
            setOrderDetailsInitialTab('esign')
            setIsOrderDetailsOpen(true)
          }}
          onAssignOrder={() => setIsAssignOpen(true)}
          onChooseTag={() => setIsChooseTagOpen(true)}
          onShareOrder={setShareOrder}
          onTagsQuickFilter={() => setIsTagsQuickFilterOpen(true)}
          onProductFilter={() => setIsProductFilterOpen(true)}
        />
        <Pagination currentPage={1} />
      </main>

      <FilterUsersDrawer isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />
      <OrderDetailsModal
        isOpen={isOrderDetailsOpen}
        initialTab={orderDetailsInitialTab}
        onClose={() => setIsOrderDetailsOpen(false)}
      />
      <AssignPersonnelModal
        isOpen={isAssignOpen}
        onClose={() => setIsAssignOpen(false)}
        onAddNew={() => {
          setIsAssignOpen(false)
          setIsAddClerkOpen(true)
        }}
      />
      <AddClerkModal isOpen={isAddClerkOpen} onClose={() => setIsAddClerkOpen(false)} />
      <ChooseTagModal
        isOpen={isChooseTagOpen}
        onCreateNew={() => {
          setIsChooseTagOpen(false)
          setIsCreateTagOpen(true)
        }}
      />
      <CreateTagModal isOpen={isCreateTagOpen} onClose={() => setIsCreateTagOpen(false)} />
      <TagsQuickFilterModal
        isOpen={isTagsQuickFilterOpen}
        onClose={() => setIsTagsQuickFilterOpen(false)}
      />
      <ProductFilterModal
        isOpen={isProductFilterOpen}
        onClose={() => setIsProductFilterOpen(false)}
      />
      <ShareClerkModal
        isOpen={Boolean(shareOrder)}
        order={shareOrder}
        onClose={() => setShareOrder(null)}
      />
    </div>
  )
}

export default Dashboard
