import Image from "next/image";

// Vraie page de connexion de SOLIDA, au format des tablettes de l'association.
export default function TabletteSolida({ priority = false }: { priority?: boolean }) {
  return (
    <div className="rounded-[1.75rem] bg-[#10201a] p-3 shadow-2xl shadow-secondary-900/30 sm:p-4">
      <Image
        src="/solida-tablette.png"
        alt="L'écran d'accueil de SOLIDA sur une tablette, avec la photo de la Présidente et le formulaire de connexion"
        width={1333}
        height={800}
        priority={priority}
        className="h-auto w-full rounded-xl"
      />
    </div>
  );
}
