import { useEffect, useState } from 'react'
import { Copy, X } from 'lucide-react'

const summaryRows = [
  ['Order ID:', '2298'],
  ['Tracking ID:', 'EL767335963IN'],
  ['Payment completed:', '27 Feb 2026 01:54 PM'],
  ['Order placed:', '27 Feb 2026 02:01 PM'],
  ['Assigned:', '3 Mar 2026 05:35 PM'],
  ['Applied:', '26 Mar 2026 10:45 AM'],
  ['Dispatched:', '27 Feb 2026 01:54 PM'],
  ['Delivered:', '30 Mar 2026 06:03 PM'],
]

const tabs = [
  'Case & Customer Details',
  'Address',
  'Products',
  'Digio eSign Documents',
]

const initialTabMap = {
  caseDetails: 'Case & Customer Details',
  esign: 'Digio eSign Documents',
}

const contentRows = {
  'Case & Customer Details': [
    ['Case Number:', 'OS/300179/2024'],
    ['Legal Name:', 'Anil philip'],
    ['Name:', 'Anil philip'],
    ['Email:', 'anilphilipka@gmail.com'],
    ['Phone:', '919495862301'],
    ['Delivery Feedback:', ''],
  ],
  Address: [
    ['Pincode:', '682028'],
    ['Address Line 1:', '67/67A flat no D 1st floor'],
    ['Address Line 2:', 'attaniyathu road vennal'],
    ['City:', 'kochi'],
    ['District:', 'kochi'],
    ['State:', 'kerala'],
    ['Country:', 'India'],
  ],
  Products: [
    ['Type:', 'judgement'],
    ['Order Date:', 'attaniyathu road vennal'],
    ['File:', 'N/A'],
  ],
  'Digio eSign Documents': [
    ['Digio ID:', 'DID260227135944268625QRGSUK5WP37'],
    ['Status:', 'Completed'],
    ['Signed Document:', 'View Signed Document'],
    ['Audit Log:', 'View Audit Log'],
  ],
}

function DetailRow({ label, value, link }) {
  return (
    <div className="grid grid-cols-[281px_1fr] items-start">
      <span className="text-base font-semibold leading-[20px] text-[#818181]">{label}</span>
      {link ? (
        <button
          type="button"
          className="w-fit text-left text-base font-semibold leading-[20px] text-[#2aa8ff] underline"
        >
          {value}
        </button>
      ) : (
        <span className="text-base font-semibold leading-[20px] text-[#160d14]">{value}</span>
      )}
    </div>
  )
}

function TabCard({ activeTab }) {
  const rows = contentRows[activeTab]

  return (
    <section className="mt-[22px] min-h-[244px] rounded-[15px] bg-[#f1f1f1] px-[30px] py-[29px]">
      {activeTab === 'Address' ? (
        <button
          type="button"
          className="absolute right-[105px] top-[596px] flex h-[32px] w-[115px] items-center justify-center gap-[5px] rounded-[5px] border border-[#ded7dc] bg-[#f9f9f9] text-sm font-medium leading-[18px] text-[#160d14]"
        >
          <Copy size={18} strokeWidth={1.5} />
          Copy Address
        </button>
      ) : null}

      {activeTab === 'Products' ? (
        <h3 className="mb-[20px] text-base font-semibold leading-[20px] text-[#160d14]">Product 1</h3>
      ) : null}

      {activeTab === 'Digio eSign Documents' ? (
        <h3 className="mb-[20px] text-base font-semibold leading-[20px] text-[#160d14]">eSign 1</h3>
      ) : null}

      <div className="flex flex-col gap-[17px]">
        {rows.map(([label, value]) => {
          const isLink =
            (activeTab === 'Products' && label === 'File:') ||
            (activeTab === 'Digio eSign Documents' &&
              (label === 'Signed Document:' || label === 'Audit Log:'))

          return <DetailRow key={label} label={label} value={value} link={isLink} />
        })}
      </div>

      {activeTab === 'Case & Customer Details' ? (
        <p className="mt-[18px] text-base font-semibold leading-[20px] text-[#160d14]">
          <span className="mr-[10px]">{'\u2022'}</span>Issue: N/A
        </p>
      ) : null}
    </section>
  )
}

function OrderDetailsModal({ isOpen, onClose, initialTab = 'caseDetails' }) {
  const [activeTab, setActiveTab] = useState('Case & Customer Details')

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTabMap[initialTab] || initialTabMap.caseDetails)
    }
  }, [initialTab, isOpen])

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45">
      <div className="relative h-[920px] w-[1096px] bg-white px-[80px] pt-[38px] text-[#160d14]">
        <button
          type="button"
          aria-label="Close order details"
          onClick={onClose}
          className="absolute right-[39px] top-[42px] flex h-8 w-8 items-center justify-center text-[#160d14]"
        >
          <X size={28} strokeWidth={1.6} />
        </button>

        <h2 className="text-[30px] font-bold leading-[39px] text-[#11060c]">Order Details</h2>

        <div className="mt-[46px] flex flex-col gap-[18px]">
          {summaryRows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[315px_1fr]">
              <span className="text-lg font-semibold leading-[22px] text-[#818181]">{label}</span>
              <span className="text-lg font-semibold leading-[22px] text-[#160d14]">{value}</span>
            </div>
          ))}
        </div>

        <div className="mt-[28px] h-px w-full bg-[#ded7dc]" />

        <nav className="mt-[30px] flex h-[49px] items-start gap-[50px]">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative h-[49px] whitespace-nowrap text-left text-[21px] leading-[27px] ${
                activeTab === tab ? 'font-semibold text-[#160d14]' : 'font-normal text-[#160d14]'
              }`}
            >
              {activeTab === tab ? (
                <span className="absolute -top-[22px] left-0 h-[3px] w-full rounded-full bg-[#612442]" />
              ) : null}
              {tab}
            </button>
          ))}
        </nav>

        <TabCard activeTab={activeTab} />
      </div>
    </div>
  )
}

export default OrderDetailsModal
