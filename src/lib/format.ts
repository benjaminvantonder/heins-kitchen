export function formatRand(amount: number): string {
  return `R${amount.toFixed(2)}`
}

export function formatRandWhole(amount: number): string {
  return Number.isInteger(amount) ? `R${amount}` : formatRand(amount)
}

export const WHATSAPP_NUMBER = '27824093020'
export const CONTACT_EMAIL = 'heinskitchen@gmail.com'
export const PHONE_HEIN = '+27824093020'
export const PHONE_TANYA = '+27726214748'

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function mailtoLink(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
