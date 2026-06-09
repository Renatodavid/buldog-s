export function formatPrice(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export function getDisplayPrice(product) {
  if (product.price != null) return formatPrice(product.price)
  if (product.options?.length) {
    const prices = product.options.map((o) => o.price)
    const min = Math.min(...prices)
    const max = Math.max(...prices)
    if (min === max) return formatPrice(min)
    return `A partir de ${formatPrice(min)}`
  }
  return ''
}
