import { useState } from 'react'
import { X, Minus, Plus, ShoppingCart } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { formatPrice } from '../utils/format'

export default function ProductOptionsModal({ product, onClose, onAddToCart }) {
  const hasOptions = Boolean(product?.options?.length)
  const [selectedOption, setSelectedOption] = useState(hasOptions ? product.options[0] : null)
  const [quantity, setQuantity] = useState(1)

  if (!product) return null

  const unitPrice = hasOptions ? selectedOption.price : product.price
  const totalPrice = unitPrice * quantity

  function handleAdd() {
    onAddToCart({
      productId: product.id,
      name: product.name,
      unitPrice,
      selectedOption: hasOptions ? selectedOption : null,
      quantity,
    })
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="options-modal-title"
      >
        <motion.button
          type="button"
          className="absolute inset-0 bg-black/50"
          onClick={onClose}
          aria-label="Fechar opções"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        <motion.div
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        >
          <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
            <img
              src={product.image}
              alt=""
              className="h-full w-full object-cover"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-gray-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-5 sm:p-6">
            <h2 id="options-modal-title" className="text-xl font-bold text-gray-900">
              {product.name}
            </h2>
            <p className="mt-1 text-sm text-gray-500">{product.description}</p>

            {hasOptions && (
              <fieldset className="mt-5">
                <legend className="mb-2 text-sm font-semibold text-gray-700">
                  Escolha uma opção
                </legend>
                <div className="grid gap-2">
                  {product.options.map((option) => {
                    const isSelected = selectedOption?.id === option.id
                    return (
                      <label
                        key={option.id}
                        className={`flex cursor-pointer items-center justify-between rounded-xl border-2 px-4 py-3 transition-colors ${
                          isSelected
                            ? 'border-brand-red bg-red-50'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="product-option"
                            value={option.id}
                            checked={isSelected}
                            onChange={() => setSelectedOption(option)}
                            className="h-4 w-4 accent-brand-red"
                          />
                          <span className="font-medium text-gray-900">{option.label}</span>
                        </span>
                        <span className="font-bold text-brand-red">{formatPrice(option.price)}</span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            )}

            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">Quantidade</span>
              <div className="flex items-center gap-3 rounded-xl bg-gray-100 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="rounded-lg bg-white p-2 text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus-visible:outline-none disabled:opacity-40"
                  disabled={quantity <= 1}
                  aria-label="Diminuir quantidade"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-bold" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="rounded-lg bg-white p-2 text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus-visible:outline-none"
                  aria-label="Aumentar quantidade"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleAdd}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-red py-4 text-base font-bold text-white shadow-lg transition-colors hover:bg-brand-red-dark focus-visible:outline-none"
              whileTap={{ scale: 0.98 }}
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              Adicionar — {formatPrice(totalPrice)}
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
