import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function Hero() {
  return (
    <section className="border-b border-yellow-200 bg-black text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-yellow-400">
              <span className="h-px w-8 bg-yellow-400" aria-hidden="true" />
              Комунікаційна інжинірингова компанія
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.15] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Інженерні системи об&apos;єкта{" "}
              <span className="inline-block -skew-x-6 bg-yellow-400 px-3 pb-1 pt-0.5 text-black">
                <span className="inline-block skew-x-6">під ключ</span>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 text-pretty md:text-lg">
              Дослідження об&apos;єкта, проєктування та електромонтажні роботи, резервне живлення, автоматизація й
              охоронна сигналізація — в одному підряді, від отримання технічних умов до введення в експлуатацію.
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="/contacts"
                className="inline-flex items-center gap-2 rounded-sm bg-yellow-400 px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-yellow-300"
              >
                Обговорити проєкт
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/directions"
                className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-yellow-400 hover:text-yellow-300"
              >
                Напрямки роботи
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="overflow-hidden rounded-md border border-white/10">
            <img
              src="/images/power-engineering.png"
              alt="Підстанція з силовими трансформаторами та лініями електропередачі у вечірньому освітленні"
              className="aspect-[4/3] w-full object-cover lg:aspect-square"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
