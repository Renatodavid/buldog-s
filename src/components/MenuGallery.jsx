import { useState } from 'react'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { MENU_PAGES } from '../data/menu'

export default function MenuGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  function goTo(index) {
    setActiveIndex((index + MENU_PAGES.length) % MENU_PAGES.length)
  }

  const page = MENU_PAGES[activeIndex]

  return (
    <section aria-labelledby="menu-gallery-title" className="border-t border-gray-200 bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 id="menu-gallery-title" className="text-xl font-extrabold text-gray-900 sm:text-2xl">
              Cardápio Original
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Fotos extraídas do cardápio físico da Buldog&apos;s
            </p>
          </div>
          <span className="rounded-full bg-brand-gold-light px-3 py-1 text-xs font-bold text-gray-800">
            {activeIndex + 1} / {MENU_PAGES.length}
          </span>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-gray-100 shadow-card ring-1 ring-gray-200">
          <motion.img
            key={page.id}
            src={page.src}
            alt={page.alt}
            className="mx-auto max-h-[70vh] w-full object-contain"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            loading="lazy"
          />

          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            className="absolute right-3 top-3 rounded-full bg-white/90 p-2.5 text-gray-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none"
            aria-label="Ampliar cardápio"
          >
            <ZoomIn className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none sm:left-4"
            aria-label="Página anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-gray-700 shadow-md backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-none sm:right-4"
            aria-label="Próxima página"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {MENU_PAGES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`flex-shrink-0 overflow-hidden rounded-lg ring-2 transition-all focus-visible:outline-none ${
                index === activeIndex ? 'ring-brand-red' : 'ring-transparent opacity-70 hover:opacity-100'
              }`}
              aria-label={`Ver página ${index + 1} do cardápio`}
              aria-current={index === activeIndex ? 'true' : undefined}
            >
              <img src={item.src} alt="" className="h-16 w-12 object-cover sm:h-20 sm:w-14" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isZoomed && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Cardápio ampliado"
          >
            <button
              type="button"
              className="absolute inset-0"
              onClick={() => setIsZoomed(false)}
              aria-label="Fechar visualização ampliada"
            />
            <motion.img
              src={page.src}
              alt={page.alt}
              className="relative z-10 max-h-full max-w-full object-contain"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
