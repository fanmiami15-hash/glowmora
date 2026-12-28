import { translate } from './i18n'
import type { Lang, Order } from './types'

function money(value: number, lang: Lang) {
  const n = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    .format(value)
    .replace(/\u202f|\u00a0/g, ' ')
  return `${n} EUR`
}

export async function downloadInvoice(order: Order, lang: Lang) {
  const { jsPDF } = await import('jspdf')
  const t = (k: Parameters<typeof translate>[1]) => translate(lang, k)
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const left = 20
  const right = 190
  let y = 25

  doc.setFillColor(0, 0, 0)
  doc.rect(0, 0, 210, 12, 'F')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(24)
  doc.text('SEPHORA', left, y + 5)
  doc.setFontSize(18)
  doc.text(t('invoice').toUpperCase(), right, y + 5, { align: 'right' })

  y += 15
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(100)
  doc.text(`${t('invoiceNumber')}: ${order.invoiceNumber}`, right, y, { align: 'right' })
  doc.text(`${t('date')}: ${new Date(order.createdAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB')}`, right, y + 5, { align: 'right' })
  doc.text(`${t('orderNumber')}: ${order.id}`, right, y + 10, { align: 'right' })
  doc.text(`${t('status')}: ${t((`status_${order.status}`) as Parameters<typeof translate>[1])}`, right, y + 15, { align: 'right' })

  doc.text('Sephora Beauté', left, y)
  doc.text('75008 Paris, France', left, y + 5)
  doc.text('contact@sephora-demo.fr', left, y + 10)

  y += 28
  doc.setTextColor(0)
  doc.setFont('helvetica', 'bold')
  doc.text(t('billedTo').toUpperCase(), left, y)
  doc.text(t('paymentMethod').toUpperCase(), 120, y)
  doc.setFont('helvetica', 'normal')
  const s = order.shippingInfo
  const billed = [s.fullName, s.address, `${s.postalCode} ${s.city}`, s.country, s.email, s.phone].filter(Boolean)
  billed.forEach((line, i) => doc.text(line, left, y + 6 + i * 5))
  doc.text(`${order.payment.brand} •••• ${order.payment.last4}`, 120, y + 6)
  doc.setFontSize(8)
  doc.setTextColor(100)
  doc.text(`${t('transaction')}: ${order.payment.transactionId}`, 120, y + 11)
  doc.setFontSize(10)
  doc.setTextColor(0)

  y += 12 + billed.length * 5
  doc.setFillColor(245, 245, 245)
  doc.rect(left, y - 5, right - left, 9, 'F')
  doc.setFont('helvetica', 'bold')
  doc.text(t('product'), left + 2, y)
  doc.text(t('qty'), 120, y, { align: 'right' })
  doc.text(t('unitPrice'), 152, y, { align: 'right' })
  doc.text(t('lineTotal'), right - 2, y, { align: 'right' })
  doc.setFont('helvetica', 'normal')

  y += 9
  for (const item of order.items) {
    doc.text(`${item.name}`, left + 2, y)
    doc.setFontSize(8)
    doc.setTextColor(110)
    doc.text(item.brand, left + 2, y + 4)
    doc.setFontSize(10)
    doc.setTextColor(0)
    doc.text(String(item.quantity), 120, y, { align: 'right' })
    doc.text(money(item.price, lang), 152, y, { align: 'right' })
    doc.text(money(item.price * item.quantity, lang), right - 2, y, { align: 'right' })
    doc.setDrawColor(230)
    doc.line(left, y + 7, right, y + 7)
    y += 13
    if (y > 260) {
      doc.addPage()
      y = 25
    }
  }

  y += 4
  const totals: [string, string][] = [
    [t('subtotal'), money(order.subtotal, lang)],
    [t('shipping'), order.shipping === 0 ? t('free') : money(order.shipping, lang)],
  ]
  totals.forEach(([label, value]) => {
    doc.text(label, 140, y)
    doc.text(value, right - 2, y, { align: 'right' })
    y += 6
  })
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.text(t('total'), 140, y + 2)
  doc.text(money(order.total, lang), right - 2, y + 2, { align: 'right' })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(120)
  doc.text(t('paymentsSecure'), 105, 285, { align: 'center' })

  doc.save(`${order.invoiceNumber}.pdf`)
}
