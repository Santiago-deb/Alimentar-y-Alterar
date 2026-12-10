import { Instagram, MapPin } from "lucide-react";
import { INSTAGRAM_URL, JORNADAS } from "@/data/content";
import { FadeIn } from "./fade-in";
import { Galeria } from "./galeria";
import { SectionHeading, SectionShell } from "./section";

export function Jornadas() {
  const { cierre } = JORNADAS;

  return (
    <SectionShell
      id={JORNADAS.id}
      labelledById="jornadas-title"
      className="bg-cream-100"
    >
      <SectionHeading
        id="jornadas-title"
        eyebrow={JORNADAS.eyebrow}
        title={JORNADAS.title}
      />

      {JORNADAS.capitulos.map((cap) => (
        <article key={cap.titulo} className="mt-14 md:mt-20">
          <FadeIn className="mx-auto max-w-2xl text-center">
            {cap.fecha ? (
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-olive-600">
                {cap.fecha}
              </p>
            ) : null}
            <h3 className="mt-2 font-heading text-2xl font-semibold text-balance text-forest-900 md:text-3xl">
              {cap.titulo}
            </h3>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-forest-800/80 md:text-lg">
              {cap.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </FadeIn>
          <Galeria photos={cap.photos} className="mt-8 md:mt-10" />
        </article>
      ))}

      {/* Cierre de la temporada */}
      <FadeIn className="mt-14 md:mt-20">
        <div className="rounded-3xl bg-forest-800 p-6 text-cream-50 md:p-10">
          <h3 className="font-heading text-2xl font-semibold text-balance md:text-3xl">
            {cierre.title}
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-cream-100/80">
            {cierre.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-cream-50 px-5 text-sm font-bold text-forest-900 transition-colors hover:bg-tan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tan-300/60"
            >
              <Instagram aria-hidden="true" className="size-4" />
              {cierre.instagramLabel}
            </a>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-tan-200">
              <MapPin aria-hidden="true" className="size-4" />
              Lago del Fuerte, Tandil
            </span>
          </div>
        </div>
      </FadeIn>
    </SectionShell>
  );
}
