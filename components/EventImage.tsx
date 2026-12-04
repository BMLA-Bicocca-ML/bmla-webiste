"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X } from "lucide-react";

/**
 * Miniatura cliccabile: al click l'immagine si apre ingrandita in un overlay.
 * Si chiude cliccando fuori, sulla X o premendo Esc.
 * L'overlay è in un portal su document.body, così non eredita l'opacità
 * (né lo stacking context) della Card degli eventi passati.
 */
export function EventImage({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Ingrandisci immagine: ${alt}`}
        className="shrink-0 cursor-zoom-in overflow-hidden rounded-md border border-border transition-colors duration-150 hover:border-accent"
      >
        <Image
          src={src}
          alt={alt}
          width={192}
          height={192}
          className="h-24 w-24 object-cover sm:h-28 sm:w-28"
        />
      </button>

      {open &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-black/80 p-4"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Chiudi"
            className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/70"
          >
            <X size={20} />
          </button>
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={1200}
            onClick={(e) => e.stopPropagation()}
            className="h-auto max-h-[90vh] w-auto max-w-full cursor-default rounded-lg object-contain"
          />
        </div>,
        document.body
      )}
    </>
  );
}
