import { X, Minus, Plus, Trash2, MessageCircle } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { formatPrice } from '../utils/format'
import { buildWhatsAppUrl } from '../utils/whatsapp'

export default function CartModal({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
}) {
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-modal-title"
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
            aria-label="Fechar carrinho"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.aside
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            <header className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h2 id="cart-modal-title" className="text-lg font-bold text-gray-900">
                  Seu Pedido
                </h2>
                <p className="text-sm text-gray-500">
                  {itemCount} {itemCount === 1 ? 'item' : 'itens'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none"
                aria-label="Fechar carrinho"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-gray-400">Seu carrinho está vazio</p>
                  <p className="mt-1 text-sm text-gray-400">
                    Adicione itens do cardápio para começar
                  </p>
                </div>
              ) : (
                <ul className="space-y-4" role="list">
                  <AnimatePresence initial={false}>
                    {cartItems.map((item) => (
                      <motion.li
                        key={item.cartKey}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        className="rounded-xl bg-gray-50 p-4"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-gray-900">{item.name}</p>
                            {item.selectedOption && (
                              <p className="text-sm text-gray-500">{item.selectedOption.label}</p>
                            )}
                            <p className="mt-1 text-sm font-bold text-brand-red">
                              {formatPrice(item.unitPrice * item.quantity)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-brand-red focus-visible:outline-none"
                            aria-label={`Remover ${item.name} do carrinho`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartKey, item.quantity - 1)}
                            className="rounded-lg bg-white p-1.5 text-gray-600 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline-none"
                            aria-label={`Diminuir quantidade de ${item.name}`}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartKey, item.quantity + 1)}
                            className="rounded-lg bg-white p-1.5 text-gray-600 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline-none"
                            aria-label={`Aumentar quantidade de ${item.name}`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {cartItems.length > 0 && (
              <footer className="sticky bottom-0 border-t border-gray-100 bg-white px-5 py-4 shadow-sticky">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-base font-semibold text-gray-700">Subtotal</span>
                  <span className="text-xl font-extrabold text-gray-900">{formatPrice(subtotal)}</span>
                </div>

                <motion.a
                  href={buildWhatsAppUrl(cartItems, subtotal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-green-600 py-4 text-base font-bold text-white shadow-lg transition-colors hover:bg-green-700 focus-visible:outline-none"
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Enviar Pedido via WhatsApp
                </motion.a>
              </footer>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
