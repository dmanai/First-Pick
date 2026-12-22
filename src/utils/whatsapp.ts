/**
 * Sanitizes a WhatsApp number and builds a https://wa.me/ URL.
 * The phone number is ONLY ever placed inside the wa.me href — never rendered as plain text.
 */
export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = sanitizePhoneDigits(whatsappNumber);
  const encoded = encodeURIComponent(message);
  if (!digits) {
    return `https://wa.me/?text=${encoded}`;
  }
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}
