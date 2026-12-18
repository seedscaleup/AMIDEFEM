"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import {
  FEATURED_PUBLICATION,
  PUBLICATIONS,
  reelEmbedUrl,
  reelUrl,
  type Publication,
} from "@/lib/publications";

// Les vidéos hébergées sur le site sont lues directement ; les autres passent par
// Facebook, dont le lecteur n'est chargé qu'au clic : l'accueil reste rapide, et rien
// n'est demandé à Facebook tant que le visiteur ne lance pas une vidéo.
export default function PublicationsPhares() {
  const [current, setCurrent] = useState<Publication | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (current && dialog && !dialog.open) dialog.showModal();
  }, [current]);

  return (
    <>
      <div className="mt-12 grid gap-6 lg:grid-cols-[5fr_7fr]">
        <Card publication={FEATURED_PUBLICATION} onPlay={setCurrent} featured />
        <div className="grid gap-6 sm:grid-cols-2">
          {PUBLICATIONS.map((publication) => (
            <Card
              key={publication.reelId}
              publication={publication}
              onPlay={setCurrent}
            />
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current?.title}
        onClose={() => setCurrent(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-auto max-h-[96dvh] max-w-[96vw] overflow-visible bg-transparent p-0 backdrop:bg-secondary-900/90"
      >
        {current && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              {current.hideSource ? (
                <span />
              ) : (
                <a
                  href={reelUrl(current.reelId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cream-50 underline-offset-4 hover:underline"
                >
                  Voir sur Facebook
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Fermer la vidéo"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-50 text-secondary-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {current.file ? (
              <video
                src={current.file}
                aria-label={current.title}
                controls
                autoPlay
                playsInline
                className={`rounded-2xl bg-black ${frame(current)}`}
              />
            ) : (
              <iframe
                src={reelEmbedUrl(current.reelId)}
                title={current.title}
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                className={`rounded-2xl border-0 bg-black ${frame(current)}`}
              />
            )}
          </div>
        )}
      </dialog>
    </>
  );
}

function frame(publication: Publication) {
  return publication.landscape
    ? "aspect-[7/4] w-[min(92vw,60rem)]"
    : "aspect-[9/16] h-[min(84dvh,163vw)]";
}

function Card({
  publication,
  onPlay,
  featured = false,
}: {
  publication: Publication;
  onPlay: (publication: Publication) => void;
  featured?: boolean;
}) {
  const { title, caption, cover, width, height } = publication;
  return (
    <button
      type="button"
      onClick={() => onPlay(publication)}
      aria-label={`Lire la vidéo : ${title}`}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl bg-cream-50 text-left shadow-sm ring-1 ring-secondary-100 transition-shadow hover:shadow-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
    >
      <span
        className={`block w-full overflow-hidden ${
          featured ? "aspect-[54/77] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={cover}
          alt=""
          width={width}
          height={height}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="block p-5">
        <span
          className={`block font-[family-name:var(--font-heading)] font-bold text-balance text-secondary-900 ${
            featured ? "text-xl sm:text-2xl" : "text-lg leading-snug"
          }`}
        >
          {title}
        </span>
        <span className="mt-2 block text-sm leading-relaxed text-foreground/75 sm:text-base">
          {caption}
        </span>
      </span>
    </button>
  );
}
