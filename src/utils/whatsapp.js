/**
 * Builds an Instagram in-app browser safe WhatsApp deep link
 * with a properly URL-encoded pre-filled message.
 *
 * @param {string} phone - Country code + digits only (e.g. "919800000000")
 * @param {string} message - Plain text inquiry message
 * @returns {string}
 */
export function buildWhatsAppUrl(phone, message) {
  const sanitizedPhone = String(phone || '').replace(/[^\d]/g, '');
  const encodedText = encodeURIComponent(message || '');
  return `https://wa.me/${sanitizedPhone}?text=${encodedText}`;
}

/**
 * Builds a plan-specific WhatsApp inquiry URL.
 *
 * @param {string} phone
 * @param {string} gymName
 * @param {{ name: string, duration: string, price: string }} plan
 * @returns {string}
 */
export function buildPlanWhatsAppUrl(phone, gymName, plan) {
  const message = `Hi ${gymName}, I would like to enquire about the ${plan.name} (${plan.duration} - ${plan.price}). Please share details and available trial slots.`;
  return buildWhatsAppUrl(phone, message);
}
