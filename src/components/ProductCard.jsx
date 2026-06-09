import { Plus } from 'lucide-react'
import { motion } from 'framer-motion'
import { getDisplayPrice } from '../utils/format'

export default function ProductCard({ product, onSelect }) {
  const hasOptions = Boolean(product.options?.length)
  const isProductShot =
    product.imageFit === 'contain' ||
    product.category === 'bebidas' ||
    product.category === 'adicionais'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-gray-100"
    >
      <div
        className={`relative overflow-hidden ${
          isProductShot ? 'aspect-square bg-black' : 'aspect-[3/2] bg-gray-100'
        }`}
      >
        <img
          src={product.image}
          alt={product.imageAlt || product.name}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
            isProductShot ? 'object-contain p-4' : 'object-cover'
          }`}
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-red px-2.5 py-1 text-xs font-bold text-white shadow-md">
            {product.badge}
          </span>
        )}
        {!isProductShot && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" aria-hidden="true" />
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold text-gray-900 sm:text-lg">{product.name}</h3>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-500 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-lg font-extrabold text-brand-red sm:text-xl">
            {getDisplayPrice(product)}
          </span>

          <motion.button
            type="button"
            onClick={() => onSelect(product)}
            className="flex items-center gap-1.5 rounded-xl bg-brand-gold px-3.5 py-2 text-sm font-bold text-gray-900 shadow-sm transition-colors hover:bg-amber-400 focus-visible:outline-none"
            whileTap={{ scale: 0.92 }}
            aria-label={hasOptions ? `Escolher opções de ${product.name}` : `Adicionar ${product.name} ao carrinho`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{hasOptions ? 'Escolher' : 'Adicionar'}</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}
