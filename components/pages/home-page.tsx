import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Starfield } from "@/components/starfield";
import { FlyingCode } from "@/components/flying-code";
import { SolarSystem } from "@/components/solar-system";
import { SiteNav } from "@/components/site-nav";
import { Reviews } from "@/components/reviews";
import { ServiceCard } from "@/components/service-card";
import { StructuredData } from "@/components/structured-data";
import { getDictionary, getNavText } from "@/lib/i18n";
import { localePath, type Locale } from "@/lib/locales";
import { services } from "@/lib/services";
import Link from "next/link";

export function HomePage({ locale }: { locale: Locale }) {
  const { name, home, nav, services: text } = getDictionary(locale);

  return (
    <main
      className="relative min-h-svh overflow-hidden"
      style={{ backgroundColor: "#020205" }}
    >
      <StructuredData locale={locale} />
      <Starfield />
      <FlyingCode />
      <SiteNav locale={locale} {...getNavText(locale)} />

      {/* Soft nebula gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 600px at 80% 20%, rgba(37,99,235,0.12), transparent 60%), radial-gradient(900px 500px at 10% 90%, rgba(147,51,234,0.10), transparent 60%)",
        }}
      />

      <section className="relative mx-auto flex min-h-svh max-w-6xl flex-col items-center gap-12 px-6 py-16 lg:flex-row lg:justify-between lg:gap-8 lg:py-0">
        {/* Text block */}
        <div className="order-2 max-w-xl text-center lg:order-1 lg:text-left">
          <div className="mb-6 flex flex-col items-center gap-4 lg:items-start">
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-white/80 uppercase">
              {home.eyebrow}
            </p>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-1.5 text-sm text-emerald-100/80 backdrop-blur">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {home.status}
            </div>
          </div>

          <h1 className="text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {home.title}{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(120deg, #fde68a 0%, #60a5fa 55%, #c084fc 100%)",
              }}
            >
              {home.titleAccent}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-md text-pretty text-base leading-relaxed text-white/60 lg:mx-0 lg:text-lg">
            {home.lead}
          </p>

          <ul
            aria-label={home.stackLabel}
            className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {["Next.js", "Laravel", "Vue", "Node.js", "MySQL"].map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/60"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-8 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 md:mx-0 md:max-w-none md:flex-row md:items-center md:gap-4 lg:justify-start">
            <Link
              href={localePath(locale, "/projects")}
              className={cn(
                buttonVariants({ size: "lg" }),
                "group h-11 w-full gap-2 bg-yellow-400 text-black shadow-lg shadow-yellow-400/20 hover:bg-yellow-300 md:w-auto",
              )}
            >
              {home.work}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={localePath(locale, "/resume")}
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-11 w-full border-white/15 bg-white/5 text-white hover:bg-white/10 md:w-auto",
              )}
            >
              {home.resume}
            </Link>
          </div>
        </div>

        {/* Solar system animation */}
        <div className="order-1 w-full lg:order-2 lg:flex-1">
          <SolarSystem locale={locale} />
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-20">
        <h2 className="font-display text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
          {text.title}
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} locale={locale} heading="h3" />
          ))}
        </div>
      </section>

      <Reviews locale={locale} className="relative mx-auto max-w-6xl px-6 pb-20" />

      <footer className="relative mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-6 text-sm text-white/45 sm:flex-row">
        <p>{name} · asweb.tech</p>
        <nav aria-label={home.socialLabel} className="flex items-center gap-2">
          {[
            { label: "Telegram", href: "https://t.me/aswebtech" },
            { label: "TikTok", href: "https://tiktok.com/@asweb.tech" },
            { label: "Instagram", href: "https://instagram.com/asweb.tech" },
            {
              label: "LinkedIn",
              href: "https://linkedin.com/in/aibek-seitzhan",
            },
          ].map(({ label, href }, index, array) => (
            <div key={label} className="flex items-center gap-3">
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} — asweb.tech`}
                className="text-white/55 transition-colors hover:text-white"
              >
                {label}
              </a>
              {/* Добавляем разделительный слеш между ссылками, кроме последней */}
              {index < array.length - 1 && (
                <span className="text-white/10 select-none" aria-hidden="true">
                  /
                </span>
              )}
            </div>
          ))}
        </nav>
      </footer>
    </main>
  );
}
