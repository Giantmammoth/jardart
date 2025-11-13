import { atelierImage } from "@/assets/images";
import { Section } from "@/components/common/Section";

const values = [
  {
    title: "Héritage artisanal",
    description:
      "Chaque pièce est façonnée à la main dans notre atelier à Antananarivo, selon des gestes transmis de génération en génération.",
  },
  {
    title: "Terre responsable",
    description:
      "Nous sélectionnons des argiles locales et des émaux naturels, pour des créations durables respectueuses de l'environnement.",
  },
  {
    title: "Dialogue végétal",
    description:
      "Nos poteries dialoguent avec la flore, pour des compositions qui célèbrent la luxuriance malagasy et la sérénité de la nature.",
  },
];

export function AboutSection() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="flex flex-col gap-6">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            Notre atelier
          </span>
          <h2 className="section-title">
            Jard&apos;art, une ode à la terre, aux mains et aux jardins malagasy.
          </h2>
          <p className="text-lg leading-relaxed text-gris-brume">
            Entre poterie, art et botanique, Jard&apos;art révèle un savoir-faire sensible
            et contemporain. Nous façonnons des objets qui racontent la relation intime
            entre la terre et la nature, invitant chacun à créer un univers végétal
            harmonieux.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="flex flex-col gap-2">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-vert-foret">
                  {value.title}
                </span>
                <p className="text-sm text-gris-brume">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute left-6 top-6 -z-10 h-full w-full rounded-[32px] bg-terra-cuite/20 blur-2xl" />
          <img
            src={atelierImage}
            alt="Artisane Jard'art modelant une poterie"
            className="h-full w-full rounded-[32px] object-cover shadow-soft"
            loading="lazy"
          />
        </div>
      </div>
    </Section>
  );
}


