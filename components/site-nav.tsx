'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, Orbit, X } from 'lucide-react'
import { LanguageSwitcher } from '@/components/language-switcher'
import { OrderDialog } from '@/components/order-dialog'
import type { NavText } from '@/lib/i18n'
import { localePath, type Locale } from '@/lib/locales'

export function SiteNav({ locale, nav, order }: { locale: Locale } & NavText) {
  const links = [
    { href: localePath(locale, '/'), label: nav.home },
    { href: localePath(locale, '/services'), label: nav.services },
    { href: localePath(locale, '/blog'), label: nav.blog },
    { href: localePath(locale, '/projects'), label: nav.projects },
    { href: localePath(locale, '/resume'), label: nav.resume },
  ]
  const [isOpen, setIsOpen] = useState(false)
  const [isOrdering, setIsOrdering] = useState(false)

  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-6 sm:py-6">
      <Link href={localePath(locale, '/')} className="group flex items-center gap-3" aria-label={nav.homeLabel} onClick={() => setIsOpen(false)}>
        <span className="flex size-9 items-center justify-center rounded-full border border-yellow-300/30 bg-yellow-300/10 text-yellow-200 transition-transform duration-300 group-hover:rotate-45">
          {/* <Orbit aria-hidden="true" className="size-5" /> */}
          <svg viewBox="0 0 100 100" className="size-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
            {/* 3 Орбиты атома */}
            <ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(0 50 50)" />
            <ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(60 50 50)" />
            <ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(120 50 50)" />
            
            {/* Ядро атома (Разноцветные протоны и нейтроны) */}
            <g stroke="none">
              <circle cx="50" cy="50" r="4.5" fill="#d00505" /> {/* красный */}
              <circle cx="42" cy="46" r="4.5" fill="#e0ff43" /> {/* Желтый */}
              <circle cx="58" cy="46" r="4.5" fill="#d00505" /> {/* красный */}
              <circle cx="44" cy="56" r="4.5" fill="#e0ff43" /> {/* Желтый */}
              <circle cx="56" cy="56" r="4.5" fill="#d00505" /> {/* красный */}
              <circle cx="50" cy="40" r="4.5" fill="#e0ff43" /> {/* Желтый */}
              <circle cx="50" cy="60" r="4.5" fill="#d00505" /> {/* красный */}
            </g>
          </svg>
        </span>
        <span className="font-display text-sm font-semibold tracking-wide text-white max-[359px]:hidden">
          asweb<span className="text-yellow-300">.tech</span>
        </span>
      </Link>

      <nav aria-label={nav.mainLabel} className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md lg:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full px-3 py-2 text-xs text-white/60 transition-all duration-300 hover:bg-white/10 hover:text-white sm:text-sm xl:px-4"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3 lg:gap-5">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setIsOrdering(true)}
          className="hidden cursor-pointer items-center gap-1 text-sm whitespace-nowrap text-white/55 transition-colors hover:text-yellow-200 lg:flex"
        >
          {nav.start} <ArrowUpRight aria-hidden="true" className="size-4" />
        </button>
        <LanguageSwitcher locale={locale} label={nav.languageLabel} />
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? nav.close : nav.open}
          onClick={() => setIsOpen((open) => !open)}
          className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label={nav.mobileLabel}
        className={`absolute left-4 right-4 top-[calc(100%-0.5rem)] overflow-hidden rounded-2xl border border-white/10 bg-[#080912]/95 p-2 shadow-2xl backdrop-blur-xl transition-all duration-300 lg:hidden ${isOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="block rounded-xl px-4 py-3 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            {link.label}
          </Link>
        ))}
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            setIsOpen(false)
            setIsOrdering(true)
          }}
          className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-1 rounded-xl bg-yellow-400 text-sm font-medium text-black transition-colors hover:bg-yellow-300"
        >
          {nav.start} <ArrowUpRight aria-hidden="true" className="size-4" />
        </button>
      </nav>

      <OrderDialog open={isOrdering} onOpenChange={setIsOrdering} locale={locale} text={order} />
    </header>
  )
}
