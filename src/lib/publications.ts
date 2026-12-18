// Publications phares de la page Facebook, affichées sur l'accueil.
// Pour en changer : remplacer l'identifiant du réel (le nombre à la fin de son
// adresse), le texte et la couverture (public/publications/).
export type Publication = {
  reelId: string;
  title: string;
  caption: string;
  cover: string;
  width: number;
  height: number;
  /** Vidéo hébergée sur le site (public/videos/) : lue sans passer par Facebook. */
  file?: string;
  /** Ne pas renvoyer vers Facebook (version en ligne là-bas à corriger). */
  hideSource?: boolean;
  /** Vidéo filmée en largeur (sinon : format vertical). */
  landscape?: boolean;
};

export const FEATURED_PUBLICATION: Publication = {
  reelId: "1684179072649748",
  title: "Une chaîne de générosité",
  caption:
    "Le mot de la Présidente, Mme Jeanine EBA épouse NGO'O, à la cérémonie de la rentrée scolaire. Notre vidéo la plus regardée.",
  cover: "/publications/presidente.jpg",
  file: "/videos/presidente.mp4",
  width: 540,
  height: 770,
};

export const PUBLICATIONS: Publication[] = [
  {
    reelId: "1116823934327902",
    title: "Un cartable, de grands espoirs",
    caption: "La remise des kits scolaires aux enfants de Mengong.",
    cover: "/publications/cartables.jpg",
    width: 540,
    height: 356,
  },
  {
    reelId: "1120253374263689",
    title: "« Le train est en marche »",
    caption: "Le témoignage de Mme Micheline ABÉLI épouse ZE, bénéficiaire.",
    cover: "/publications/temoignage.jpg",
    // Bandeau corrigé (« autonomisation ») : la version Facebook garde la faute.
    file: "/videos/temoignage.mp4",
    hideSource: true,
    width: 580,
    height: 435,
    landscape: true,
  },
  {
    reelId: "1183210407382428",
    title: "Mengong, 2022 : notre histoire",
    caption: "Comment des femmes de Mengong ont choisi d'avancer ensemble.",
    cover: "/publications/histoire.jpg",
    width: 540,
    height: 405,
  },
  {
    reelId: "1639089430916569",
    title: "Une assemblée, une famille, une vision",
    caption: "L'assemblée générale de Nko'ovos II.",
    cover: "/publications/assemblee.jpg",
    width: 540,
    height: 405,
  },
];

export function reelUrl(reelId: string) {
  return `https://www.facebook.com/reel/${reelId}/`;
}

export function reelEmbedUrl(reelId: string) {
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    reelUrl(reelId)
  )}&show_text=false&autoplay=true&width=540`;
}
