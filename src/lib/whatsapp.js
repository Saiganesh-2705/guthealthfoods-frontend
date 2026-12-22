import { BRAND, formatPrice } from './config';

// Builds the pre-filled "Order via WhatsApp" link with full GST / weight / delivery breakdown.
export function buildWhatsAppOrderUrl(items, customer = {}, summary = null) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const lines = [
    `Hello ${BRAND.name}! I'd like to place an order:`,
    '',
    ...items.map(
      (i, n) =>
        `${n + 1}. ${i.name} (${i.variantLabel}) x ${i.quantity} = ${formatPrice(i.price * i.quantity)}`
    ),
  ];

  if (summary) {
    lines.push(
      '',
      `Subtotal: ${formatPrice(summary.subtotal)}`,
      `Total Weight: ${summary.totalWeightKg} kg`,
      `GST (5%): ${formatPrice(summary.gst)}`,
      `Delivery (${summary.zone}): ${summary.deliveryCharge === 0 ? 'FREE' : formatPrice(summary.deliveryCharge)}`,
      `*Total: ${formatPrice(summary.total)}*`
    );
  } else {
    lines.push('', `*Total: ${formatPrice(subtotal)}*`);
  }

  if (summary?.orderId) lines.push(`Order ID: ${summary.orderId}`);
  if (summary?.paymentChannel) lines.push(`Payment Method: ${summary.paymentChannel}`);

  if (customer.name) lines.push('', `Name: ${customer.name}`);
  if (customer.phone) lines.push(`Phone: ${customer.phone}`);
  if (customer.address) lines.push(`Address: ${customer.address}`);
  if (customer.city || customer.state || customer.pincode) {
    lines.push(
      `Location: ${[customer.city, customer.state, customer.pincode].filter(Boolean).join(', ')}`
    );
  }

  lines.push('', 'Please confirm availability and delivery details. Thank you!');

  return `${BRAND.whatsappOrderUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const whatsappHelloUrl = `${BRAND.whatsappOrderUrl}?text=${encodeURIComponent(
  `Hello ${BRAND.name}! I have a question about your products.`
)}`;
