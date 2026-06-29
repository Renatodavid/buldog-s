import { formatPrice } from './format'

const WHATSAPP_NUMBER = '5521966803947'
const SUPPORT_WHATSAPP_NUMBER = '5521987051725'

export function buildWhatsAppIntroUrl(message) {
  return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function buildWhatsAppUrl(cartItems, subtotal) {
  const lines = [
    '🍔 *Pedido Buldog\'s*',
    '',
    '*Itens do pedido:*',
  ]

  cartItems.forEach((item, index) => {
    const optionLabel = item.selectedOption ? ` (${item.selectedOption.label})` : ''
    lines.push(
      `${index + 1}. ${item.quantity}x ${item.name}${optionLabel} — ${formatPrice(item.unitPrice * item.quantity)}`
    )
  })

  lines.push(
    '',
    `*Subtotal:* ${formatPrice(subtotal)}`,
    '',
    '💳 Qual a forma de pagamento? (Dinheiro, PIX ou Cartão)',
    '📍 Qual o endereço para entrega?',
    '',
    'Obrigado! 🐶'
  )

  const message = lines.join('\n')
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
