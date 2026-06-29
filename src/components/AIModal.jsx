import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function AIModal({ config, onClose }) {
  if (!config) return null

  const { title, image, description, confirmText, cancelText, onConfirm } = config

  const handleConfirm = () => {
    onClose()
    onConfirm?.()
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
      >
        <motion.button
          type="button"
          className="absolute inset-0"
          onClick={onClose}
          aria-label="Fechar modal"
        />

        <motion.div
          className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
          initial={{ y: 24, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 24, opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-start justify-between border-b border-gray-200 px-6 py-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{title}</h2>
              <p className="mt-1 text-sm text-gray-500">Clique em Liberar acesso para iniciar pelo WhatsApp.</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 focus-visible:outline-none"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {image && (
            <div className="px-6 pt-5">
              <img
                src={image}
                alt="Imagem de contato"
                className="mx-auto h-40 w-40 rounded-3xl object-cover"
              />
            </div>
          )}

          <div className="space-y-4 px-6 py-5 text-sm text-gray-600">
            {typeof description === 'string' ? (
              description.split('\n').map((line, index) => (
                <p key={index} className={index > 0 ? 'mt-2' : undefined}>
                  {line}
                </p>
              ))
            ) : (
              description
            )}
          </div>

          <div className="flex flex-col gap-3 border-t border-gray-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-none"
            >
              {cancelText || 'Cancelar'}
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="rounded-2xl bg-brand-red px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-none"
            >
              {confirmText || 'Confirmar'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
