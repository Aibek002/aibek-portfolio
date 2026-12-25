import type { Dictionary } from '@/lib/dictionaries/ru'

export function ServiceProcess({ text }: { text: Dictionary['services'] }) {
  return (
    <section className="mt-16">
      <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">{text.processTitle}</h2>
      <ol className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {text.steps.map((step, i) => (
          <li key={step.title} className="flex gap-4 border-t border-white/10 pt-5">
            <span className="font-display text-2xl font-semibold text-yellow-300" aria-hidden="true">{i + 1}</span>
            <div>
              <h3 className="font-semibold text-white">{step.title}</h3>
              <p className="mt-1.5 leading-7 text-white/60">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
