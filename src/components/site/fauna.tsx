import { FAUNA } from "@/data/content";
import { FadeIn } from "./fade-in";
import { Galeria } from "./galeria";
import { SectionHeading, SectionShell } from "./section";

export function Fauna() {
  return (
    <SectionShell id={FAUNA.id} labelledById="fauna-title" className="pt-0 md:pt-0">
      <SectionHeading id="fauna-title" eyebrow={FAUNA.eyebrow} title={FAUNA.title} />
      <FadeIn className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-forest-800/80 md:text-lg">
        <p>{FAUNA.intro}</p>
      </FadeIn>
      <Galeria photos={FAUNA.photos} className="mt-10 md:mt-14" />
    </SectionShell>
  );
}
