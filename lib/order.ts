/** Order form rules shared by the browser and the server. */
export type Order = {
  name: string
  contact: string
  /** A service slug, OTHER_SERVICE, or empty when the visitor is not sure. */
  service: string
  /** The visitor's own words, used with OTHER_SERVICE. */
  customService: string
  message: string
}

export const OTHER_SERVICE = 'other'

export type OrderField = 'name' | 'contact' | 'customService' | 'message'

export const ORDER_LIMITS = { name: 80, contact: 100, customService: 100, message: 2000 }

/** A phone number, an email, or a Telegram username or link. */
function isContact(value: string) {
  const digits = value.replace(/\D/g, '').length
  return (
    (/^[\d\s()+.-]+$/.test(value) && digits >= 10 && digits <= 15) ||
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
    /^(@|(https?:\/\/)?t\.me\/)?[a-z]\w{4,31}$/i.test(value)
  )
}

export function invalidFields({ name, contact, service, customService, message }: Order): OrderField[] {
  const fields: OrderField[] = []
  if (!name || name.length > ORDER_LIMITS.name) fields.push('name')
  if (contact.length > ORDER_LIMITS.contact || !isContact(contact)) fields.push('contact')
  if (service === OTHER_SERVICE && (!customService || customService.length > ORDER_LIMITS.customService)) {
    fields.push('customService')
  }
  if (!message || message.length > ORDER_LIMITS.message) fields.push('message')
  return fields
}
