import { useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import CategoryFilter from './components/CategoryFilter'
import ProductCard from './components/ProductCard'
import ProductOptionsModal from './components/ProductOptionsModal'
import CartModal from './components/CartModal'
import StickyCartBar from './components/StickyCartBar'
import MenuGallery from './components/MenuGallery'
import Footer from './components/Footer'
import AIModalAnimated from './components/AIModalAnimated'
import { aiCommand } from './aiCommand'
import { CATEGORIES, PRODUCTS } from './data/menu'

function createCartKey(productId, optionId) {
  return optionId ? `${productId}-${optionId}` : productId
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [cartItems, setCartItems] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [aiModalConfig, setAiModalConfig] = useState(null)

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS
    return PRODUCTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  )

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  )

  function handleProductSelect(product) {
    if (product.options?.length) {
      setSelectedProduct(product)
      return
    }
    handleAddToCart({
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      selectedOption: null,
      quantity: 1,
    })
  }

  function handleAddToCart({ productId, name, unitPrice, selectedOption, quantity }) {
    const cartKey = createCartKey(productId, selectedOption?.id)

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey)
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }
      return [
        ...prev,
        {
          cartKey,
          productId,
          name,
          unitPrice,
          selectedOption,
          quantity,
        },
      ]
    })
  }

  function handleUpdateQuantity(cartKey, newQuantity) {
    if (newQuantity < 1) {
      handleRemoveItem(cartKey)
      return
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  function handleRemoveItem(cartKey) {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey))
  }

  function handleRequestWhatsApp() {
    aiCommand.action({
      showModal: (modalConfig) => setAiModalConfig(modalConfig),
    })
  }

  function closeAIModal() {
    setAiModalConfig(null)
  }

  return (
    <div className="min-h-screen pb-24 sm:pb-8">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <CategoryFilter
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main className="mx-auto max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
        <section aria-label="Lista de produtos">
          <AnimatePresence mode="popLayout">
            <div
              key={activeCategory}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5"
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={handleProductSelect}
                />
              ))}
            </div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <p className="py-12 text-center text-gray-400">
              Nenhum produto nesta categoria.
            </p>
          )}
        </section>
      </main>

      <MenuGallery />

      <Footer />
      {aiModalConfig && <AIModalAnimated config={aiModalConfig} onClose={closeAIModal} />}

      {selectedProduct && (
        <ProductOptionsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        subtotal={subtotal}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onRequestWhatsApp={handleRequestWhatsApp}
      />

      <StickyCartBar
        cartCount={cartCount}
        subtotal={subtotal}
        onOpenCart={() => setIsCartOpen(true)}
        isCartOpen={isCartOpen}
      />
    </div>
  )
}
