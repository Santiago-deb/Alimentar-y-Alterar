import Image from "next/image";
import type { Photo } from "@/data/content";
import { cn } from "@/lib/utils";

/** Grilla de fotos: la primera va destacada (2×2) y cada una abre la imagen completa. */
export function Galeria({ photos, className }: { photos: Photo[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4", className)}>
      {photos.map((photo, i) => (
        <li key={photo.src} className={cn(i === 0 && "col-span-2 row-span-2")}>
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
  );
}
