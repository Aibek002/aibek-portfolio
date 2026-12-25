import { LOCALES } from '@/lib/locales'
import { invalidFields, OTHER_SERVICE, type Order } from '@/lib/order'
import { getService } from '@/lib/services'

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
/** Slows down repeated sending. It lives in memory, so each server instance counts separately. */
const recent = new Map<string, number[]>()

function isTooFrequent(ip: string) {
  const now = Date.now()
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key)
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS)
  if (times.length >= MAX_PER_WINDOW) return true
  recent.set(ip, [...times, now])
  return false
}

const fail = (error: string, status: number) => Response.json({ error }, { status })

/** Receives the order form and passes it to the owner's Telegram chat. */
export async function POST(request: Request) {
  // Only the site's own pages may send orders.
  const origin = request.headers.get('origin')
  if (origin && origin.replace(/^https?:\/\//, '') !== request.headers.get('host')) return fail('forbidden', 403)

  const body: unknown = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return fail('invalid', 400)
  const text = (key: string) => {
    const value = (body as Record<string, unknown>)[key]
    return typeof value === 'string' ? value.trim() : ''
  }

  // People do not see this field, so only a bot fills it in.
  if (text('website')) return Response.json({ ok: true })

  const order: Order = {
    name: text('name'),
    contact: text('contact'),
    service: text('service'),
    customService: text('customService'),
    message: text('message'),
  }
  if (invalidFields(order).length) return fail('invalid', 400)

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) {
    console.error('Order form: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set')
    return fail('unavailable', 503)
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (isTooFrequent(ip)) return fail('too-many', 429)

  const locale = text('locale')
  const service =
    order.service === OTHER_SERVICE ? `другое — ${order.customService}` : getService(order.service)?.text.ru.name
  const message = [
    'Новая заявка с сайта',
    '',
    `Имя: ${order.name}`,
    `Контакт: ${order.contact}`,
    `Услуга: ${service ?? 'не выбрана'}`,
    `Язык: ${LOCALES.find((known) => known === locale) ?? 'неизвестно'}`,
    '',
    order.message,
  ].join('\n')

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(8000),
    })
    if (response.ok) return Response.json({ ok: true })
    console.error('Order form: Telegram answered', response.status)
  } catch (error) {
    // The address contains the token, so only the error's name is logged.
    console.error('Order form: Telegram is unreachable:', error instanceof Error ? error.name : 'unknown error')
  }
  return fail('unavailable', 502)
}
