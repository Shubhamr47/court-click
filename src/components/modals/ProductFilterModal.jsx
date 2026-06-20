import { useState } from 'react'

const products = ['All', 'Judgement', 'Interim Order', 'Other']

function ProductFilterModal({ isOpen, onClose }) {
  const [selectedProducts, setSelectedProducts] = useState(['Judgement'])

  if (!isOpen) {
    return null
  }

  const toggleProduct = (product) => {
    setSelectedProducts((current) =>
      current.includes(product) ? current.filter((item) => item !== product) : [...current, product],
    )
  }

  return (
    <div className="fixed inset-0 z-[70] bg-[#1f1f1f]">
      <section className="absolute left-[28px] top-[54px] h-[232px] w-[277px] rounded-[7px] bg-white px-[19px] pt-[20px]">
        <div className="flex flex-col gap-[12px]">
          {products.map((product) => (
            <label key={product} className="flex h-[16px] items-center gap-[14px]">
              <input
                type="checkbox"
                checked={selectedProducts.includes(product)}
                onChange={() => toggleProduct(product)}
                className="h-[14px] w-[14px] rounded-[2px] border border-[#7c6274] accent-[#7c6274]"
              />
              <span className="text-[11px] font-normal leading-[14px] text-[#160d14]">{product}</span>
            </label>
          ))}
        </div>

        <footer className="absolute bottom-[12px] right-[16px] flex items-center gap-[7px]">
          <button
            type="button"
            onClick={() => {
              setSelectedProducts([])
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

export default ProductFilterModal
