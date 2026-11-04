import Image from "next/image";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { JORNADAS } from "@/data/content";
import { cn } from "@/lib/utils";
import { FadeIn } from "./fade-in";
import { SectionHeading, SectionShell } from "./section";

export function Jornadas() {
  const { next } = JORNADAS;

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

      <FadeIn className="mx-auto mt-6 max-w-2xl space-y-4 text-center text-base leading-relaxed text-forest-800/80 md:text-lg">
        {JORNADAS.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </FadeIn>

      {/* Galería: la foto de los diplomas va destacada */}
      <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-4 md:gap-4">
        {JORNADAS.photos.map((photo, i) => (
          <li
            key={photo.src}
            className={cn(i === 0 && "col-span-2 row-span-2")}
          >
            <a
              href={photo.src}
              target="_blank"
              rel="noopener"
              className="group relative block aspect-[3/4] h-full overflow-hidden rounded-2xl bg-tan-200 shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-600/60"
              aria-label={`Ver foto completa: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </a>
          </li>
        ))}
      </ul>

      {/* Próximas jornadas */}
      <FadeIn className="mt-14 md:mt-20">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-forest-800 p-6 text-cream-50 md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-balance md:text-3xl">
              {next.title}
            </h3>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-cream-100/80">
              {next.description}
            </p>
            <ul className="mt-6 space-y-2.5">
              {next.dates.map((d) => (
                <li key={d} className="flex items-center gap-3 text-lg font-semibold">
                  <CalendarDays aria-hidden="true" className="size-5 text-tan-300" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-tan-200">
              <span className="inline-flex items-center gap-2">
                <Clock aria-hidden="true" className="size-4" />
                {next.time}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4" />
                Lago del Fuerte, Tandil
              </span>
            </p>
          </div>
          <a
            href={next.flyer.src}
            target="_blank"
            rel="noopener"
            className="mx-auto block w-full max-w-64 overflow-hidden rounded-2xl shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tan-300/60"
          >
            <Image
              src={next.flyer.src}
              alt={next.flyer.alt}
              width={next.flyer.width}
              height={next.flyer.height}
              sizes="16rem"
              className="h-auto w-full"
            />
          </a>
        </div>
      </FadeIn>
    </SectionShell>
  );
}
