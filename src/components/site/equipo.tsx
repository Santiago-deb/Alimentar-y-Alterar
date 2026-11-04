import Image from "next/image";
import { EQUIPO } from "@/data/content";
import { FadeIn } from "./fade-in";
import { SectionHeading, SectionShell } from "./section";

export function Equipo() {
  return (
    <SectionShell id={EQUIPO.id} labelledById="equipo-title">
      <SectionHeading
        id="equipo-title"
        eyebrow={EQUIPO.eyebrow}
        title={EQUIPO.title}
        description={EQUIPO.intro}
      />

      <FadeIn className="mt-10 md:mt-14">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-card">
          <Image
            src={EQUIPO.group.src}
            alt={EQUIPO.group.alt}
            fill
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover"
          />
        </div>
      </FadeIn>

      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
        {EQUIPO.groups.map((g, i) => (
          <li key={g.src}>
            <FadeIn delay={i * 0.06}>
              <figure className="overflow-hidden rounded-2xl border border-tan-200/50 bg-white shadow-card">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-3 py-3 text-center font-heading text-sm font-semibold leading-snug text-forest-900">
                  {g.name}
                </figcaption>
              </figure>
            </FadeIn>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
