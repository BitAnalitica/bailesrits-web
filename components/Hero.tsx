import Image from "next/image";
import { WhatsAppIcon, PinIcon, ArrowIcon } from "./Icons";
import { waLink, WA_MESSAGES } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      {/* soft background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blush blur-2xl sm:h-96 sm:w-96" />
        <div className="absolute -left-32 top-1/2 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-16">
        <div className="relative z-10">
          <p
            className="hero-in inline-flex items-center gap-2 rounded-full border border-burgundy/15 bg-white/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
            Academia de baile · Jesús María
          </p>

          <h1
            id="hero-title"
            className="hero-in hero-d1 mt-5 font-display text-[2.45rem] font-extrabold leading-[0.98] tracking-[-0.03em] text-espresso min-[390px]:text-[2.9rem] sm:text-6xl lg:text-[4.4rem]"
          >
            Siente el ritmo.
            <span className="block text-burgundy">Baila salsa</span>
            <span className="block">
              y <span className="italic text-crimson">bachata</span>.
            </span>
          </h1>

          <p
            className="hero-in hero-d2 mt-5 max-w-xl text-base leading-relaxed text-espresso/80 sm:text-lg"
          >
            En <strong className="font-semibold text-espresso">Escuela de Baile Rits</strong> puedes
            aprender salsa y bachata desde cero, además de merengue y otros ritmos latinos.
            Clases para adolescentes, jóvenes y adultos.
          </p>

          <div
            className="hero-in hero-d3 mt-7 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap"
          >
            <a
              href={waLink(WA_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-crimson px-6 text-base font-semibold text-white shadow-[0_12px_28px_rgba(169,43,36,0.28)] transition-colors hover:bg-burgundy"
            >
              <WhatsAppIcon className="h-5.5 w-5.5" />
              Consultar por WhatsApp
            </a>
            <a
              href="#clases"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-burgundy/25 bg-white/60 px-6 text-base font-semibold text-burgundy transition-colors hover:bg-blush"
            >
              Ver clases
              <ArrowIcon className="h-4.5 w-4.5" />
            </a>
          </div>

          <ul
            className="hero-in hero-d4 mt-7 flex flex-wrap gap-2"
            aria-label="Ritmos"
          >
            {["Salsa", "Bachata", "Merengue", "Ritmos latinos"].map((t) => (
              <li
                key={t}
                className="rounded-full bg-blush px-3.5 py-1.5 text-sm font-medium text-burgundy"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div
          className="hero-in-scale hero-d2 relative mx-auto w-full max-w-[26rem] lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 h-full w-full rounded-[2.2rem] border-2 border-gold/60 sm:-right-4 sm:-top-4"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-espresso shadow-[0_30px_60px_-20px_rgba(122,28,50,0.45)]">
            <div className="absolute -inset-y-8 inset-x-0">
              <Image
                src="/images/salsa-dip-estudio.webp"
                alt="Pareja realizando una figura de salsa en un estudio con fondo oscuro"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 26rem, 34rem"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso/70 to-transparent"
            />
            <p className="absolute bottom-4 left-4 right-4 font-display text-lg font-bold text-white sm:text-xl">
              Desde cero, a tu ritmo.
            </p>
          </div>

          <div className="absolute -left-2 top-6 sm:-left-8 sm:top-10">
            <div
              className="hero-in hero-d5 flex items-center gap-2.5 rounded-2xl bg-cream/95 px-3.5 py-2.5 shadow-[0_12px_30px_rgba(31,20,23,0.18)] backdrop-blur"
            >
              <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-gold/20 text-gold-deep">
                <PinIcon className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.7rem] font-medium uppercase tracking-wider text-espresso/70">
                  Estamos en
                </span>
                <span className="block text-sm font-semibold text-espresso">Jesús María, Lima</span>
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute -bottom-5 -right-2 hidden h-24 w-28 overflow-hidden rounded-2xl border-4 border-cream shadow-xl min-[400px]:block sm:-right-6"
          >
            <Image
              src="/images/pareja-bailando-colores.webp"
              alt=""
              fill
              sizes="120px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
