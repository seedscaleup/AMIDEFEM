"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

// Campagne de sensibilisation : les visuels publiés sur les réseaux, dans l'ordre.
// Le texte de chaque visuel est repris ici pour les lecteurs d'écran.
const SLIDES = [
  "Contrôler n'est pas protéger. Certaines attitudes présentées comme des preuves d'amour peuvent cacher une volonté de domination.",
  "1. Exiger l'accès à son téléphone. La confiance ne se prouve pas par la surveillance.",
  "2. Décider des personnes qu'elle peut fréquenter. Une relation saine respecte les liens avec les autres.",
  "3. Contrôler ses dépenses et ses déplacements. La sécurité ne doit pas servir de prétexte à la privation de liberté.",
  "4. Ces comportements peuvent être des signaux d'alerte.",
  "5. Le respect et la sécurité ne devraient jamais être négociables. Partagez ce message pour sensibiliser avec respect.",
];

const ARROW =
  "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-secondary-500 text-cream-50 transition-colors hover:bg-secondary-600 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-default disabled:bg-secondary-100 disabled:text-secondary-900/40";

export default function Campagne() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function go(to: number) {
    const el = track.current;
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: to * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
  }

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
      <div>
        <SectionHeading
          eyebrow="Sensibilisation"
          title="Contrôler n'est pas protéger"
          description="Surveiller son téléphone, choisir ses amies, compter ses dépenses : ce ne sont pas des preuves d'amour. Apprenons à reconnaître les signaux d'alerte."
        />
        <div className="mt-8 flex items-center gap-4">
          <button type="button" className={ARROW} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Visuel précédent">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" className={ARROW} onClick={() => go(index + 1)} disabled={index === SLIDES.length - 1} aria-label="Visuel suivant">
            <ChevronRight className="h-6 w-6" />
          </button>
          <p className="font-semibold text-secondary-900" aria-live="polite">
            {index + 1} / {SLIDES.length}
          </p>
        </div>
      </div>
      <div
        ref={track}
        role="group"
        aria-label="Campagne « Contrôler n'est pas protéger », 6 visuels"
        tabIndex={0}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex w-full max-w-[36rem] snap-x snap-mandatory justify-self-center overflow-x-auto rounded-3xl shadow-lg ring-1 ring-secondary-100 [scrollbar-width:none] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
      >
        {SLIDES.map((alt, i) => (
          <Image
            key={alt}
            src={`/campagnes/controler-${i}.jpg`}
            alt={alt}
            width={1080}
            height={1080}
            sizes="(min-width: 1024px) 36rem, 92vw"
            className="aspect-square w-full shrink-0 snap-center object-cover"
          />
        ))}
      </div>
    </div>
  );
}
