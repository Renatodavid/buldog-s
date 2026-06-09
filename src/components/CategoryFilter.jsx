import { motion } from 'framer-motion'

export default function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <nav aria-label="Filtrar por categoria" className="sticky top-[84px] z-30 border-b border-gray-100 bg-gray-50/95 backdrop-blur-md sm:top-[96px]">
      <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6">
        <ul className="scrollbar-hide flex gap-2 overflow-x-auto pb-1" role="list">
          {categories.map((category) => {
            const isActive = activeCategory === category.id
            return (
              <li key={category.id} className="flex-shrink-0">
                <button
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none ${
                    isActive
                      ? 'text-white'
                      : 'bg-white text-gray-600 shadow-sm ring-1 ring-gray-200 hover:bg-gray-100'
                  }`}
                  aria-pressed={isActive}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="category-pill"
                      className="absolute inset-0 rounded-full bg-brand-red"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
