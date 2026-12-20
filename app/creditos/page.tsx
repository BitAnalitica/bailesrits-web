import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description: "Créditos y licencias de las fotografías usadas en el sitio de demostración de Escuela de Baile Rits.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

const credits = [
  {
    file: "salsa-dip-estudio.webp",
    use: "Portada (hero)",
    author: "Alexander Capodiferro Casado",
    url: "https://www.pexels.com/photo/elegant-dance-duo-performing-salsa-in-studio-38787642/",
  },
  {
    file: "baile-latino-pareja.webp",
    use: "Sección La academia",
    author: "Alexander Capodiferro Casado",
    url: "https://www.pexels.com/photo/elegant-latin-dance-couple-in-motion-38787636/",
  },
  {
    file: "salsa-luz-azul.webp",
    use: "Sección La academia y llamada final",
    author: "Erika Reyes",
    url: "https://www.pexels.com/photo/man-and-woman-dancing-14100621/",
  },
  {
    file: "pareja-bailando-colores.webp",
    use: "Detalle de portada y galería",
    author: "RDNE Stock project",
    url: "https://www.pexels.com/photo/a-couple-dancing-together-8249231/",
  },
  {
    file: "salsa-pose-estudio.webp",
    use: "Galería",
    author: "Alexander Capodiferro Casado",
    url: "https://www.pexels.com/photo/elegant-salsa-dance-pair-in-dramatic-lighting-38787643/",
  },
  {
    file: "pareja-bailando-atardecer.webp",
    use: "Galería",
    author: "Artyom Malyukov",
    url: "https://www.pexels.com/photo/man-and-a-woman-dancing-together-12675262/",
  },
];

export default function Creditos() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-14 sm:px-6">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-burgundy hover:underline"
      >
        ← Volver al inicio
      </Link>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-espresso">
        Créditos de fotos
      </h1>
      <p className="mt-4 leading-relaxed text-espresso/80">
        Las fotografías de este sitio de demostración provienen de{" "}
        <a
          href="https://www.pexels.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-crimson underline underline-offset-4"
        >
          Pexels
        </a>{" "}
        y se usan bajo la{" "}
        <a
          href="https://www.pexels.com/license/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-crimson underline underline-offset-4"
        >
          licencia de Pexels
        </a>
        . Son imágenes referenciales y no muestran necesariamente las instalaciones de la academia.
      </p>
      <ul className="mt-8 divide-y divide-burgundy/10 rounded-3xl border border-burgundy/10 bg-white/70">
        {credits.map((c) => (
          <li key={c.file} className="p-5">
            <p className="font-display text-lg font-bold text-burgundy">{c.use}</p>
            <p className="mt-1 text-sm text-espresso/80">
              Foto de <span className="font-semibold">{c.author}</span> en Pexels
            </p>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 items-center break-all text-sm text-crimson underline underline-offset-4"
            >
              {c.url}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm text-espresso/70">
        Diseñado por{" "}
        <a
          href="https://bitanalitica.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-burgundy underline underline-offset-4"
        >
          Bitanalitica.com
        </a>
      </p>
    </main>
  );
}
