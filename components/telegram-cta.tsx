import { Send } from 'lucide-react'

export function TelegramButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="https://t.me/aswebtech"
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-11 items-center gap-2 rounded-lg bg-yellow-400 px-5 text-sm font-medium text-black transition-colors hover:bg-yellow-300"
    >
      <Send className="size-4" aria-hidden="true" /> {children}
    </a>
  )
}

export function TelegramCta({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <aside className="mt-14 rounded-3xl border border-yellow-300/20 bg-yellow-300/[0.06] p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-white">{title}</h2>
      <p className="mt-3 mb-6 leading-7 text-white/65">{text}</p>
      <TelegramButton>{button}</TelegramButton>
    </aside>
  )
}
