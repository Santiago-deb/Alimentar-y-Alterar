"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * Grilla de fotos: la primera va destacada (2×2). Al tocar una se abre grande
 * en la misma página (visor con <dialog>): flechas o teclado para pasar,
 * Esc / clic afuera / botón para cerrar.
 */
export function Galeria({ photos, className }: { photos: Photo[]; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [actual, setActual] = useState<number | null>(null);

  const abrir = (i: number) => {
    setActual(i);
    dialogRef.current?.showModal();
  };
  const cerrar = () => dialogRef.current?.close();
  const mover = useCallback(
    (paso: number) =>
      setActual((i) => (i === null ? i : (i + paso + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (actual === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [actual, mover]);

  const foto = actual === null ? null : photos[actual];

  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4", className)}>
        {photos.map((photo, i) => (
          <li key={photo.src} className={cn(i === 0 && "col-span-2 row-span-2")}>
            <button
              type="button"
              onClick={() => abrir(i)}
              className="group relative block aspect-[3/4] h-full w-full cursor-zoom-in overflow-hidden rounded-2xl bg-tan-200 shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-600/60"
              aria-label={`Ver foto completa: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setActual(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) cerrar();
        }}
        aria-label={foto?.alt ?? "Foto"}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-forest-900/90"
      >
        {foto ? (
          <div
            className="flex h-full w-full items-center justify-center p-4 md:p-12"
            onClick={(e) => {
              if (e.target === e.currentTarget) cerrar();
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={foto.src}
              alt={foto.alt}
              className="max-h-full max-w-full rounded-2xl object-contain shadow-card-hover"
            />
            <p className="absolute inset-x-0 bottom-4 px-16 text-center text-sm text-cream-100/85">
              {foto.alt} · {(actual ?? 0) + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={cerrar}
              aria-label="Cerrar"
              className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-cream-50/15 text-cream-50 hover:bg-cream-50/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tan-300/60"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
            {photos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => mover(-1)}
                  aria-label="Foto anterior"
                  className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream-50/15 text-cream-50 hover:bg-cream-50/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tan-300/60"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => mover(1)}
                  aria-label="Foto siguiente"
                  className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream-50/15 text-cream-50 hover:bg-cream-50/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tan-300/60"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  );
}
