import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Eye,
  HeartHandshake,
  Languages,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import TabletteSolida from "@/components/TabletteSolida";
import { SOLIDA_APK_URL, SOLIDA_URL } from "@/lib/solida";

export const metadata: Metadata = {
  title: "SOLIDA, notre application",
  description:
    "SOLIDA est l'application de l'AMIDEFEM : un reçu pour chaque versement, un espace personnel pour chaque membre, et une trace claire de ce que l'association fait ensemble.",
};

const FOR_MEMBERS = [
  {
    icon: Eye,
    title: "Votre situation, quand vous voulez",
    description:
      "Votre espace personnel montre votre cotisation et l'historique de vos versements.",
  },
  {
    icon: ReceiptText,
    title: "Un reçu pour chaque versement",
    description:
      "Chaque reçu porte un numéro. Vous gardez la preuve, l'association aussi.",
  },
  {
    icon: HeartHandshake,
    title: "Vos demandes suivies",
    description:
      "Pour un secours ou un projet, vous faites votre demande et vous voyez où elle en est.",
  },
  {
    icon: Languages,
    title: "En français ou en anglais",
    description: "Chacune choisit sa langue, et l'application s'en souvient.",
  },
];

const STEPS = [
  {
    title: "Installez l'application",
    description:
      "Sur un téléphone ou une tablette Android, touchez « Télécharger l'application », puis ouvrez le fichier pour l'installer.",
  },
  {
    title: "Connectez-vous",
    description:
      "Ouvrez SOLIDA, choisissez « Espace membre », puis entrez votre matricule et le code provisoire remis par votre agente.",
  },
  {
    title: "Choisissez votre propre code",
    description:
      "Vous le changez à la première connexion. Ne le donnez à personne, même à une proche.",
  },
];

const TRUST = [
  "Chaque opération garde le nom de la personne qui l'a faite, la date et l'heure.",
  "Une opération ne s'efface pas : une erreur se corrige, et la correction reste visible.",
  "Chaque personne de l'équipe ne voit que ce que son rôle demande.",
];

export default function SolidaPage() {
  return (
    <>
      <section className="bg-cream-50 py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[5fr_6fr]">
          <div>
            <h1 className="font-[family-name:var(--font-heading)] text-4xl font-extrabold text-balance text-secondary-900 sm:text-5xl">
              SOLIDA garde la trace de ce que nous faisons ensemble
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/80">
              C&rsquo;est l&rsquo;application de l&rsquo;AMIDEFEM. Les
              cotisations, les reçus et les demandes y sont réunis, et chaque
              membre peut y consulter sa propre situation.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={SOLIDA_URL}
                className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-6 py-3 text-base font-semibold text-cream-50 transition-colors hover:bg-primary-800"
              >
                Ouvrir SOLIDA
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={SOLIDA_APK_URL}
                download
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-semibold text-secondary-900 ring-1 ring-secondary-300 transition-colors hover:bg-secondary-50"
              >
                <Download className="h-4 w-4" />
                Télécharger l&rsquo;application
              </a>
            </div>
            <p className="mt-4 text-sm text-foreground/75">
              Application Android (version 7 ou plus). Réservée aux membres et à
              l&rsquo;équipe de l&rsquo;AMIDEFEM.
            </p>
          </div>
          <TabletteSolida priority />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Pour les membres"
            title="Ce que SOLIDA change pour vous"
          />
          <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {FOR_MEMBERS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex gap-4">
                <Icon className="mt-0.5 h-7 w-7 shrink-0 text-primary-600" strokeWidth={2} />
                <div>
                  <dt className="font-[family-name:var(--font-heading)] text-lg font-semibold text-secondary-900">
                    {title}
                  </dt>
                  <dd className="mt-1 text-base leading-relaxed text-foreground/75">
                    {description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-secondary-900 py-16 text-cream-50 sm:py-24">
        <Container>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-balance sm:text-4xl">
            Commencer en trois étapes
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {STEPS.map(({ title, description }, i) => (
              <li key={title} className="border-t-2 border-primary-400 pt-5">
                <p className="font-[family-name:var(--font-heading)] text-xl font-semibold">
                  {i + 1}. {title}
                </p>
                <p className="mt-2 text-base leading-relaxed text-cream-100/85">
                  {description}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col items-center gap-6 rounded-3xl bg-cream-50 p-6 text-secondary-900 sm:flex-row sm:p-8">
            <Image
              src="/solida-qr-apk.png"
              alt="Code QR pour télécharger l'application SOLIDA"
              width={180}
              height={180}
              className="h-40 w-40 shrink-0 rounded-xl"
            />
            <div>
              <p className="font-[family-name:var(--font-heading)] text-xl font-semibold">
                Installer SOLIDA sur votre téléphone
              </p>
              <p className="mt-2 text-base leading-relaxed text-foreground/80">
                Scannez ce code avec l&rsquo;appareil photo de votre téléphone
                Android, ou touchez le bouton ci-dessous. Si le téléphone le
                demande, autorisez l&rsquo;installation depuis cette source.
              </p>
              <a
                href={SOLIDA_APK_URL}
                download
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary-700 px-6 py-3 text-base font-semibold text-cream-50 transition-colors hover:bg-primary-800"
              >
                <Download className="h-4 w-4" />
                Télécharger l&rsquo;application
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-[5fr_7fr]">
          <div>
            <ShieldCheck className="h-10 w-10 text-primary-600" strokeWidth={2} />
            <h2 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-balance text-secondary-900">
              La confiance, vérifiable
            </h2>
          </div>
          <ul className="divide-y divide-secondary-100">
            {TRUST.map((line) => (
              <li
                key={line}
                className="py-5 text-lg leading-relaxed text-foreground/85 first:pt-0"
              >
                {line}
              </li>
            ))}
          </ul>
        </Container>
        <Container className="mt-12">
          <Link
            href="/epargne-credit"
            className="inline-flex items-center gap-2 text-base font-semibold text-primary-700 hover:text-primary-800"
          >
            Découvrir le programme Épargne &amp; Crédit
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Container>
      </section>
    </>
  );
}
