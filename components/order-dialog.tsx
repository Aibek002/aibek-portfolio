'use client'

import { useState, type FormEvent } from 'react'
import { usePathname } from 'next/navigation'
import { CircleCheck, Send, X } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { NavText } from '@/lib/i18n'
import type { Locale } from '@/lib/locales'
import { invalidFields, ORDER_LIMITS, OTHER_SERVICE, type Order, type OrderField } from '@/lib/order'

type OrderText = NavText['order']

type OrderDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  locale: Locale
  text: OrderText
}

const CONTROL =
  'w-full rounded-lg border border-white/15 bg-white/5 px-3 text-base text-white outline-none transition-colors placeholder:text-white/35 focus-visible:border-yellow-300/70 focus-visible:ring-2 focus-visible:ring-yellow-300/25 aria-invalid:border-red-400'
const BUTTON =
  'inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-yellow-400 px-5 text-sm font-medium text-black transition-colors hover:bg-yellow-300 disabled:cursor-default disabled:opacity-60'

export function OrderDialog({ open, onOpenChange, locale, text }: OrderDialogProps) {
  return (
    // A click outside must not throw away what the visitor has typed.
    <Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-[#0b0c16] p-5 text-white ring-white/10 sm:max-w-lg sm:p-7"
      >
        <DialogClose
          aria-label={text.close}
          className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-5" aria-hidden="true" />
        </DialogClose>
        <OrderForm locale={locale} text={text} />
      </DialogContent>
    </Dialog>
  )
}

function OrderForm({ locale, text }: { locale: Locale; text: OrderText }) {
  const pathname = usePathname()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [invalid, setInvalid] = useState<OrderField[]>([])
  const [telegramText, setTelegramText] = useState('')
  const errors = { name: text.nameError, contact: text.contactError, customService: text.customServiceError, message: text.messageError }
  const currentService = text.services.find(({ slug }) => pathname.endsWith(`/${slug}`))?.slug ?? ''
  const [service, setService] = useState(currentService)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const order: Order = {
      name: value('name'),
      contact: value('contact'),
      service,
      customService: value('customService'),
      message: value('message'),
    }

    const fields = invalidFields(order)
    setInvalid(fields)
    if (fields.length) {
      form.querySelector<HTMLElement>(`[name="${fields[0]}"]`)?.focus()
      return
    }

    setStatus('sending')
    const sent = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...order, locale, website: value('website') }),
    }).then((response) => response.ok, () => false)
    const serviceName = order.customService || text.services.find(({ slug }) => slug === service)?.name
    setTelegramText([serviceName, order.message].filter(Boolean).join('\n'))
    setStatus(sent ? 'sent' : 'failed')
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-center py-6 text-center">
        <CircleCheck className="size-14 text-emerald-300" strokeWidth={1.5} aria-hidden="true" />
        <DialogTitle className="mt-5 font-display text-2xl leading-tight font-semibold">{text.sentTitle}</DialogTitle>
        <DialogDescription className="mt-3 max-w-sm text-base leading-7 text-white/65">{text.sentText}</DialogDescription>
        <DialogClose className={`${BUTTON} mt-7`}>{text.close}</DialogClose>
      </div>
    )
  }

  const field = (name: OrderField) => ({
    id: `order-${name}`,
    name,
    maxLength: ORDER_LIMITS[name],
    required: true,
    'aria-invalid': invalid.includes(name),
    'aria-describedby': invalid.includes(name) ? `order-${name}-error` : undefined,
    onChange: () => setInvalid((fields) => fields.filter((other) => other !== name)),
  })
  const error = (name: OrderField) =>
    invalid.includes(name) && (
      <p id={`order-${name}-error`} className="mt-1.5 text-sm text-red-300">
        {errors[name]}
      </p>
    )

  return (
    <>
      <div className="pr-10">
        <DialogTitle className="font-display text-2xl leading-tight font-semibold">{text.title}</DialogTitle>
        <DialogDescription className="mt-2 text-sm leading-6 text-white/60">{text.lead}</DialogDescription>
      </div>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div>
          <label htmlFor="order-name" className="mb-1.5 block text-sm text-white/80">{text.name}</label>
          <input {...field('name')} autoComplete="name" className={`${CONTROL} h-11`} />
          {error('name')}
        </div>
        <div>
          <label htmlFor="order-contact" className="mb-1.5 block text-sm text-white/80">{text.contact}</label>
          <input {...field('contact')} placeholder={text.contactHint} autoCapitalize="none" className={`${CONTROL} h-11`} />
          {error('contact')}
        </div>
        <div>
          <label htmlFor="order-service" className="mb-1.5 block text-sm text-white/80">{text.service}</label>
          <select
            id="order-service"
            name="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            className={`${CONTROL} h-11 [&>option]:bg-[#0b0c16]`}
          >
            <option value="">{text.serviceUnknown}</option>
            {text.services.map(({ slug, name }) => (
              <option key={slug} value={slug}>{name}</option>
            ))}
            <option value={OTHER_SERVICE}>{text.serviceOther}</option>
          </select>
        </div>
        {service === OTHER_SERVICE && (
          <div>
            <label htmlFor="order-customService" className="mb-1.5 block text-sm text-white/80">{text.customService}</label>
            <input {...field('customService')} placeholder={text.customServiceHint} className={`${CONTROL} h-11`} />
            {error('customService')}
          </div>
        )}
        <div>
          <label htmlFor="order-message" className="mb-1.5 block text-sm text-white/80">{text.message}</label>
          <textarea {...field('message')} rows={4} placeholder={text.messageHint} className={`${CONTROL} resize-y py-2.5`} />
          {error('message')}
        </div>
        {/* A trap for bots: people never see or reach this field. */}
        <div className="hidden" aria-hidden="true">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>

        {status === 'failed' && (
          <div role="alert" className="rounded-lg border border-red-400/30 bg-red-400/10 p-4 text-sm leading-6 text-white/85">
            <p>{text.failed}</p>
            <a
              href={`https://t.me/aswebtech?text=${encodeURIComponent(telegramText)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-2 font-medium text-yellow-300 hover:text-yellow-200"
            >
              <Send className="size-4" aria-hidden="true" /> {text.telegram}
            </a>
          </div>
        )}

        <button type="submit" disabled={status === 'sending'} className={BUTTON}>
          {status === 'sending' ? text.sending : text.submit}
        </button>
        <p className="text-center text-xs leading-5 text-white/50">{text.privacy}</p>
      </form>
    </>
  )
}
