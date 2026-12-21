import { BRAND, formatPrice } from './config';

// Builds the "Order via WhatsApp" link from the current cart.
// Optional `customer` lets us pre-fill name/address if the shopper already typed them.
export function buildWhatsAppOrderUrl(items, customer = {}) {
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const lines = [
    `Hello ${BRAND.name}! I'd like to place an order:`,
    '',
    ...items.map(
      (i, n) =>
        `${n + 1}. ${i.name} (${i.variantLabel}) x ${i.quantity} = ${formatPrice(i.price * i.quantity)}`
    ),
    '',
    `*Total: ${formatPrice(total)}*`,
  ];

  if (customer.name) lines.push('', `Name: ${customer.name}`);
  if (customer.address) lines.push(`Address: ${customer.address}`);
  lines.push('', 'Please confirm availability and delivery details. Thank you!');

  return `${BRAND.whatsappOrderUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export const whatsappHelloUrl = `${BRAND.whatsappOrderUrl}?text=${encodeURIComponent(
  `Hello ${BRAND.name}! I have a question about your products.`
)}`;
