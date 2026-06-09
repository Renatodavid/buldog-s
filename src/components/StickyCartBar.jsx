import { ShoppingBag } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { formatPrice } from '../utils/format'

export default function StickyCartBar({ cartCount, subtotal, onOpenCart, isCartOpen }) {
  if (cartCount === 0 || isCartOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-3 shadow-sticky backdrop-blur-md sm:hidden"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        <motion.button
          type="button"
          onClick={onOpenCart}
          className="flex w-full items-center justify-between rounded-2xl bg-brand-red px-5 py-3.5 text-white shadow-lg focus-visible:outline-none"
          whileTap={{ scale: 0.98 }}
          aria-label={`Ver carrinho com ${cartCount} itens, subtotal ${formatPrice(subtotal)}`}
        >
          <span className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span className="font-bold">
              {cartCount} {cartCount === 1 ? 'item' : 'itens'}
            </span>
          </span>
          <span className="font-extrabold">{formatPrice(subtotal)}</span>
        </motion.button>
      </motion.div>
    </AnimatePresence>
  )
}
