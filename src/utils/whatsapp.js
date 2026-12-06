import { formatCurrency, sanitizePhone } from './format'

export function buildOrderMessage ({ store, cartItems, total, customer }) {
  const lines = [
    `*Novo Pedido - ${store.name}*`,
    '',
    '*Itens do pedido:*'
  ]

  cartItems.forEach((item) => {
    const subtotal = item.price * item.quantity
    lines.push(
      `• ${item.quantity}x ${item.name} (${formatCurrency(item.price)}) = *${formatCurrency(subtotal)}*`
    )
  })

  lines.push('')
  lines.push(`*Total: ${formatCurrency(total)}*`)
  lines.push('')
  lines.push('*Dados do cliente:*')
  lines.push(`• Nome: ${customer.name.trim()}`)
  lines.push(`• WhatsApp: ${customer.whatsapp.trim()}`)

  if (customer.notes && customer.notes.trim()) {
    lines.push(`• Observações: ${customer.notes.trim()}`)
  }

  return lines.join('\n')
}

export function buildWhatsAppUrl (storeWhatsapp, message) {
  let digits = sanitizePhone(storeWhatsapp)
  if (digits.length === 10 || digits.length === 11) {
    digits = `55${digits}`
  }
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${digits}?text=${encoded}`
}
