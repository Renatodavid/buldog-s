import { ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Header({ cartCount, onOpenCart }) {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <div className="min-w-0 flex-1">
          <img
            src="/images/logo-header.png"
            alt="Buldog's — O Verdadeiro Hot Dog Carioca"
            className="h-12 w-auto max-w-[200px] rounded-lg object-contain object-left sm:h-14 sm:max-w-[240px]"
            width={240}
            height={56}
            fetchPriority="high"
          />
          <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">Cardápio Digital</p>
        </div>

        <motion.button
          type="button"
          onClick={onOpenCart}
          className="relative flex flex-shrink-0 items-center gap-2 rounded-full bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-red-dark focus-visible:outline-none sm:px-5"
          whileTap={{ scale: 0.95 }}
          aria-label={`Abrir carrinho com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
        >
          <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">Carrinho</span>
          {cartCount > 0 && (
            <motion.span
              key={cartCount}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-gold px-1 text-xs font-bold text-gray-900"
              aria-hidden="true"
            >
              {cartCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </header>
  )
}
