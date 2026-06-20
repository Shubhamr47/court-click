import { useEffect, useMemo, useState } from 'react'
import { Copy, Share2, X } from 'lucide-react'

function getShareLink(order) {
  const path = `/orders/${encodeURIComponent(order.orderNumber)}`

  if (typeof window === 'undefined') {
    return path
  }

  return `${window.location.origin}${path}`
}

function getShareData(order) {
  const url = getShareLink(order)

  return {
    title: `Order ${order.orderNumber}`,
    text: `${order.clerk} is assigned to collect documents for ${order.userName}'s order ${order.orderNumber}.`,
    url,
  }
}

function ShareClerkModal({ isOpen, order, onClose }) {
  const [copyStatus, setCopyStatus] = useState('')
  const shareData = useMemo(() => (order ? getShareData(order) : null), [order])

  useEffect(() => {
    if (isOpen) {
      setCopyStatus('')
    }
  }, [isOpen, order])

  if (!isOpen || !order || !shareData) {
    return null
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      await navigator.share(shareData)
      return
    }

    await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`)
    setCopyStatus('Copied')
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareData.url)
    setCopyStatus('Copied')
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/40 pt-[120px]">
      <section className="relative w-[520px] rounded-[5px] bg-white px-[38px] pb-[34px] pt-[42px] text-[#160d14] shadow-[0_4px_18px_rgba(0,0,0,0.18)]">
        <button
          type="button"
          aria-label="Close share clerk"
          onClick={onClose}
          className="absolute right-[20px] top-[20px] flex h-9 w-9 items-center justify-center text-[#4f4f4f]"
        >
          <X size={27} strokeWidth={1.8} />
        </button>

        <h2 className="text-[26px] font-bold leading-[34px] text-[#11060c]">Share Clerk Details</h2>
        <p className="mt-[8px] text-base leading-[22px] text-[#818181]">
          Share assigned clerk and order details with the customer.
        </p>

        <div className="mt-[28px] rounded-[8px] border border-[#ded7dc] bg-[#f9f9f9] px-[18px] py-[16px]">
          <p className="text-lg font-semibold leading-[23px] text-[#160d14]">{order.clerk}</p>
          <p className="mt-[5px] text-sm leading-[18px] text-[#818181]">
            {order.userName} - {order.orderNumber}
          </p>
          <p className="mt-[14px] break-all text-sm leading-[19px] text-[#5e575c]">
            {shareData.url}
          </p>
        </div>

        <footer className="mt-[30px] flex items-center justify-end gap-[10px]">
          <button
            type="button"
            onClick={handleCopy}
            className="flex h-[48px] w-[132px] items-center justify-center gap-[8px] rounded-[28px] border border-[#5c1d42] bg-white text-base font-semibold leading-[20px] text-[#5c1d42]"
          >
            <Copy size={18} strokeWidth={1.7} />
            {copyStatus || 'Copy Link'}
          </button>
          <button
            type="button"
            onClick={handleNativeShare}
            className="flex h-[48px] w-[156px] items-center justify-center gap-[8px] rounded-[28px] bg-[#5c1d42] text-base font-semibold leading-[20px] text-white"
          >
            <Share2 size={18} strokeWidth={1.7} />
            Share
          </button>
        </footer>
      </section>
    </div>
  )
}

export default ShareClerkModal
