import Image from "next/image";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import {
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
  PinIcon,
  ClockIcon,
  ArrowIcon,
} from "@/components/Icons";
import { BUSINESS, SITE_URL, waLink, WA_MESSAGES } from "@/lib/site";

const services = [
  {
    n: "01",
    title: "Salsa desde cero",
    text: "Clases de salsa para empezar sin experiencia previa y aprender los pasos básicos con buena base.",
    msg: WA_MESSAGES.salsa,
  },
  {
    n: "02",
    title: "Bachata desde cero",
    text: "Clases de bachata pensadas para quienes quieren dar sus primeros pasos en este ritmo.",
    msg: WA_MESSAGES.bachata,
  },
  {
    n: "03",
    title: "Merengue y ritmos latinos",
    text: "Merengue y otros ritmos latinos para ampliar tu repertorio y disfrutar más cada baile.",
    msg: WA_MESSAGES.merengue,
  },
  {
    n: "04",
    title: "Adolescentes, jóvenes y adultos",
    text: "Clases para distintas edades: adolescentes, jóvenes y adultos que quieren aprender a bailar.",
    msg: WA_MESSAGES.edades,
  },
  {
    n: "05",
    title: "Ensayo de coreografías",
    text: "Ensayo de coreografías para ocasiones especiales, por ejemplo el baile de novios.",
    msg: WA_MESSAGES.coreografia,
  },
];

const steps = [
  {
    title: "Escríbenos",
    text: "Cuéntanos por WhatsApp qué ritmo te interesa y si empiezas desde cero.",
  },
  {
    title: "Consulta horarios",
    text: "Te compartimos los horarios disponibles y resolvemos tus dudas sobre las clases.",
  },
  {
    title: "Ven a bailar",
    text: "Te esperamos en Pje. Adan Mejía 135, Jesús María, para empezar a moverte al ritmo latino.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#negocio`,
  name: BUSINESS.name,
  description:
    "Academia de baile en Jesús María, Lima: clases de salsa y bachata desde cero, merengue y otros ritmos latinos.",
  url: SITE_URL,
  telephone: BUSINESS.phoneE164,
  image: `${SITE_URL}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.district,
    postalCode: BUSINESS.postalCode,
    addressRegion: "Lima",
    addressCountry: BUSINESS.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.lat,
    longitude: BUSINESS.lng,
  },
  hasMap: BUSINESS.mapsUrl,
  sameAs: [BUSINESS.instagram, BUSINESS.facebook],
};

const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  "Escuela de Baile Rits, Pje. Adan Mejía 135, Jesús María, Lima, Perú",
)}&ll=${BUSINESS.lat},${BUSINESS.lng}&z=16&output=embed`;

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-burgundy focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Saltar al contenido
      </a>
      <Header />

      <main id="contenido">
        <Hero />

        {/* Marquee */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-gold/30 bg-burgundy py-3 text-cream"
        >
          <div className="marquee-track flex w-max gap-10 whitespace-nowrap font-display text-lg font-bold uppercase tracking-[0.2em] sm:text-xl">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-10">
                {["Salsa", "Bachata", "Merengue", "Ritmos latinos", "Desde cero", "Coreografías"].map(
                  (w) => (
                    <span key={w} className="flex items-center gap-10">
                      {w}
                      <span className="text-[#F0C36A]">✦</span>
                    </span>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Clases */}
        <section id="clases" aria-labelledby="clases-title" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Nuestras clases</p>
              <h2
                id="clases-title"
                className="mt-3 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight text-espresso sm:text-5xl"
              >
                Elige tu ritmo y <span className="text-burgundy">empieza a bailar</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-espresso/75 sm:text-lg">
                Escríbenos por WhatsApp para consultar detalles de cada clase.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <li key={s.n} className={i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-burgundy/10 bg-white/70 p-6 shadow-[0_10px_30px_-18px_rgba(122,28,50,0.35)] transition-transform duration-300 hover:-translate-y-1">
                      <span
                        aria-hidden="true"
                        className="font-display text-4xl font-extrabold text-gold/70"
                      >
                        {s.n}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-burgundy sm:text-[1.35rem]">
                        {s.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[0.97rem] leading-relaxed text-espresso/75">{s.text}</p>
                      <a
                        href={waLink(s.msg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-blush px-4 text-sm font-semibold text-crimson transition-colors hover:bg-crimson hover:text-white"
                      >
                        <WhatsAppIcon className="h-4.5 w-4.5" />
                        Consultar
                        <span className="sr-only"> sobre {s.title.toLowerCase()} por WhatsApp</span>
                      </a>
                    </article>
                  </Reveal>
                </li>
              ))}

              <li>
                <Reveal delay={0.3} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-3xl bg-burgundy p-6 text-cream">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0C36A]">¿No sabes por dónde empezar?</p>
                      <p className="mt-3 font-display text-2xl font-bold leading-tight">
                        Cuéntanos qué te gustaría aprender.
                      </p>
                    </div>
                    <a
                      href={waLink(WA_MESSAGES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-cream px-5 font-semibold text-burgundy transition-colors hover:bg-gold hover:text-espresso"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Hablar por WhatsApp
                    </a>
                  </div>
                </Reveal>
              </li>
            </ul>
          </div>
        </section>

        {/* Academia */}
        <section id="academia" aria-labelledby="academia-title" className="bg-blush/60 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative aspect-[4/5] w-[82%] overflow-hidden rounded-[2rem] bg-espresso shadow-xl">
                <div className="absolute -inset-y-6 inset-x-0">
                  <div className="relative h-full w-full">
                    <Image
                      src="/images/baile-latino-pareja.webp"
                      alt="Pareja de baile latino en una pose elegante dentro de un estudio"
                      fill
                      sizes="(max-width: 1024px) 70vw, 26rem"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 right-0 aspect-[3/4] w-[46%] overflow-hidden rounded-[1.5rem] border-[6px] border-cream shadow-xl">
                <Image
                  src="/images/salsa-luz-azul.webp"
                  alt="Pareja bailando salsa con iluminación azul en un estudio"
                  fill
                  sizes="(max-width: 1024px) 40vw, 14rem"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="rhythm-lines absolute -left-3 top-8 h-24 w-16 opacity-80 sm:-left-6"
              />
            </Reveal>

            <div className="pt-4 lg:pt-0">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">La academia</p>
                <h2
                  id="academia-title"
                  className="mt-3 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight text-espresso sm:text-5xl"
                >
                  Un espacio para <span className="text-burgundy">aprender a bailar</span>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-espresso/80 sm:text-lg">
                  Escuela de Baile Rits es una academia de baile en Jesús María dedicada a la salsa,
                  la bachata y los ritmos latinos. Si nunca has bailado, puedes empezar desde cero;
                  si tienes un evento especial, también puedes ensayar tu coreografía con nosotros.
                </p>
              </Reveal>
              <ul className="mt-7 space-y-3">
                {[
                  "Salsa y bachata desde cero",
                  "Merengue y otros ritmos latinos",
                  "Adolescentes, jóvenes y adultos",
                  "Ensayo de coreografías, como el baile de novios",
                ].map((t, i) => (
                  <li key={t}>
                    <Reveal delay={i * 0.05}>
                      <span className="flex items-start gap-3 text-[0.98rem] font-medium text-espresso">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-burgundy text-xs text-cream"
                        >
                          ✓
                        </span>
                        {t}
                      </span>
                    </Reveal>
                  </li>
                ))}
              </ul>
              <Reveal delay={0.2}>
                <a
                  href={waLink(WA_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-13 items-center gap-2.5 rounded-full bg-crimson px-6 font-semibold text-white transition-colors hover:bg-burgundy"
                >
                  <WhatsAppIcon className="h-5.5 w-5.5" />
                  Quiero más información
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Galería */}
        <section id="galeria" aria-labelledby="galeria-title" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Galería</p>
                <h2
                  id="galeria-title"
                  className="mt-3 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight text-espresso sm:text-5xl"
                >
                  Pasión en <span className="text-burgundy">cada paso</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm text-espresso/70">
                Imágenes referenciales de baile latino. Créditos en la página de créditos.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
              <Reveal className="col-span-2 lg:row-span-2">
                <figure className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-auto lg:h-full lg:min-h-[30rem]">
                  <Image
                    src="/images/pareja-bailando-colores.webp"
                    alt="Pareja bailando con ropa colorida frente a un mural tropical"
                    fill
                    sizes="(max-width: 1024px) 92vw, 36rem"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </figure>
              </Reveal>
              <Reveal delay={0.08}>
                <figure className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image
                    src="/images/salsa-pose-estudio.webp"
                    alt="Pareja de salsa en una pose con el brazo en alto"
                    fill
                    sizes="(max-width: 1024px) 46vw, 18rem"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </figure>
              </Reveal>
              <Reveal delay={0.14}>
                <figure className="relative aspect-[3/4] overflow-hidden rounded-3xl">
                  <Image
                    src="/images/pareja-bailando-atardecer.webp"
                    alt="Pareja bailando al aire libre durante el atardecer"
                    fill
                    sizes="(max-width: 1024px) 46vw, 18rem"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </figure>
              </Reveal>
              <Reveal delay={0.2} className="col-span-2">
                <div className="flex h-full min-h-28 flex-col justify-center rounded-3xl bg-espresso p-6 text-cream">
                  <p className="font-display text-xl font-bold leading-snug sm:text-2xl">
                    ¿Preparando el baile de novios u otra coreografía?
                  </p>
                  <a
                    href={waLink(WA_MESSAGES.coreografia)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-gold px-5 text-sm font-semibold text-espresso transition-colors hover:bg-cream"
                  >
                    Consultar ensayo de coreografías
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Cómo empezar */}
        <section
          id="como-empezar"
          aria-labelledby="pasos-title"
          className="bg-burgundy py-16 text-cream sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0C36A]">Cómo empezar</p>
              <h2
                id="pasos-title"
                className="mt-3 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
              >
                Tres pasos para tu primera clase
              </h2>
            </Reveal>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 0.08} className="h-full">
                    <div className="h-full rounded-3xl border border-cream/15 bg-cream/5 p-6 backdrop-blur-sm">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-gold font-display text-xl font-extrabold text-espresso">
                        {i + 1}
                      </span>
                      <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-cream/85">{s.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Ubicación */}
        <section id="ubicacion" aria-labelledby="ubicacion-title" className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">Ubicación y contacto</p>
              <h2
                id="ubicacion-title"
                className="mt-3 font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight text-espresso sm:text-5xl"
              >
                Te esperamos en <span className="text-burgundy">Jesús María</span>
              </h2>

              <div className="mt-8 space-y-4">
                <div className="flex gap-4 rounded-2xl border border-burgundy/10 bg-white/70 p-4">
                  <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-burgundy">
                    <PinIcon className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso/70">Dirección</p>
                    <p className="mt-0.5 font-medium text-espresso">
                      Pje. Adan Mejía 135, Jesús María 15072, Lima, Perú
                    </p>
                    <p className="mt-1.5">
                      <a
                        href={BUSINESS.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-crimson underline-offset-4 hover:underline"
                      >
                        Cómo llegar en Google Maps
                        <ArrowIcon className="h-4 w-4" />
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-burgundy/10 bg-white/70 p-4">
                  <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-burgundy">
                    <WhatsAppIcon className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso/70">WhatsApp</p>
                    <p className="mt-0.5">
                      <a
                        href={waLink(WA_MESSAGES.general)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center font-medium text-espresso underline-offset-4 hover:underline"
                      >
                        +51 940 299 490
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 rounded-2xl border border-burgundy/10 bg-white/70 p-4">
                  <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-burgundy">
                    <ClockIcon className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso/70">Horario</p>
                    <p className="mt-0.5">
                      <a
                        href={waLink(WA_MESSAGES.horarios)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center font-medium text-espresso underline-offset-4 hover:underline"
                      >
                        Horario: consúltanos por WhatsApp
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-sm font-medium text-espresso/70">Síguenos:</span>
                <a
                  href={BUSINESS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de Escuela de Baile Rits"
                  className="grid h-11 w-11 place-items-center rounded-full border border-burgundy/15 text-burgundy transition-colors hover:bg-blush"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
                <a
                  href={BUSINESS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook de Escuela de Baile Rits"
                  className="grid h-11 w-11 place-items-center rounded-full border border-burgundy/15 text-burgundy transition-colors hover:bg-blush"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="min-h-[20rem]">
              <div className="h-full min-h-[20rem] overflow-hidden rounded-3xl border border-burgundy/10 shadow-[0_20px_50px_-25px_rgba(122,28,50,0.4)] lg:min-h-[30rem]">
                <iframe
                  title="Mapa de ubicación de Escuela de Baile Rits en Jesús María"
                  src={mapEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[20rem] w-full border-0 lg:min-h-[30rem]"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* CTA final */}
        <section aria-labelledby="cta-title" className="px-4 pb-16 sm:px-6 sm:pb-24">
          <Reveal className="mx-auto max-w-6xl">
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-espresso px-6 py-12 text-center text-cream sm:px-12 sm:py-16">
              <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-35">
                <Image
                  src="/images/salsa-luz-azul.webp"
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-br from-burgundy/90 via-espresso/85 to-espresso/95"
              />
              <h2
                id="cta-title"
                className="mx-auto max-w-2xl font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
              >
                ¿Listo para dar el primer paso?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
                Escríbenos por WhatsApp y consulta cómo empezar tus clases de salsa, bachata o ritmos latinos.
              </p>
              <a
                href={waLink(WA_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-13 items-center gap-2.5 rounded-full bg-gold px-7 text-base font-semibold text-espresso transition-colors hover:bg-cream"
              >
                <WhatsAppIcon className="h-5.5 w-5.5" />
                Escribir por WhatsApp
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-burgundy/10 bg-cream pb-24 pt-12 sm:pb-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-extrabold text-burgundy">Escuela de Baile Rits</p>
            <p className="mt-2 text-sm leading-relaxed text-espresso/75">
              Academia de baile · Salsa, bachata y ritmos latinos
              <br />
              Pje. Adan Mejía 135, Jesús María, Lima
            </p>
          </div>
          <nav aria-label="Enlaces del pie de página">
            <ul className="flex flex-col text-sm">
              {[
                { href: "#clases", label: "Clases" },
                { href: "#academia", label: "La academia" },
                { href: "#ubicacion", label: "Ubicación" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-11 items-center text-espresso/80 hover:text-burgundy">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/creditos" className="inline-flex min-h-11 items-center text-espresso/80 hover:text-burgundy">
                  Créditos de fotos
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex items-start gap-3 md:justify-end">
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Escuela de Baile Rits"
              className="grid h-11 w-11 place-items-center rounded-full border border-burgundy/15 text-burgundy hover:bg-blush"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Escuela de Baile Rits"
              className="grid h-11 w-11 place-items-center rounded-full border border-burgundy/15 text-burgundy hover:bg-blush"
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl flex-col gap-2 border-t border-burgundy/10 px-4 pt-6 text-sm text-espresso/70 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>Sitio de demostración</p>
          <p>
            Diseñado por{" "}
            <a
              href="https://bitanalitica.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-burgundy underline-offset-4 hover:underline"
            >
              Bitanalitica.com
            </a>
          </p>
        </div>
      </footer>

      <FloatingWhatsApp />
    </>
  );
}
