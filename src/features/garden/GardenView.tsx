import { motion } from "framer-motion";

import { Button } from "@/components/common/Button";
import { Section } from "@/components/common/Section";
import { contentService } from "@/core/services/content-service";

const inspirations = contentService.getGardenInspirations();

const services = [
  {
    title: "Conseil botanique",
    description:
      "Analyse de l'exposition, choix des essences, conception de palettes végétales adaptées à vos espaces intérieurs ou extérieurs.",
  },
  {
    title: "Scénographie végétale",
    description:
      "Création de jardins éphémères, vitrines et événements, en dialoguant avec nos poteries et structures artesanales.",
  },
  {
    title: "Installation & suivi",
    description:
      "Mise en place par notre équipe, entretien initial, carnet d'entretien personnalisé et suivi trimestriel.",
  },
];

export function GardenView() {
  return (
    <>
      <Section>
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="flex flex-col gap-5">
            <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
              Jardin d&apos;exception
            </span>
            <h1 className="section-title">
              Composer des jardins qui respirent la terre malagasy et la luxuriance
              tropicale.
            </h1>
            <p className="text-base text-gris-brume">
              Jard&apos;art conçoit des univers végétaux sur-mesure : terrasses urbaines,
              atriums d&apos;hôtels, patios résidentiels ou espaces culturels. Nous marions
              poteries, structures en bambou, fibres naturelles et végétation locale.
            </p>
            <Button variant="primary" className="w-fit">
              Lancer mon projet végétal
            </Button>
          </div>
          <div className="grid gap-5 rounded-[32px] border border-beige bg-white/90 p-8 shadow-card">
            <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
              Nos accompagnements
            </span>
            <div className="grid gap-4">
              {services.map((service) => (
                <div key={service.title} className="rounded-3xl border border-beige bg-white px-5 py-5">
                  <h3 className="text-lg font-semibold text-vert-foret">{service.title}</h3>
                  <p className="mt-2 text-sm text-gris-brume">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section subdued>
        <div className="flex flex-col gap-6 text-center">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            Inspirations Jard&apos;art
          </span>
          <h2 className="section-title mx-auto max-w-3xl">
            Deux scénographies végétales pour nourrir votre créativité
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {inspirations.map((inspiration, index) => (
            <motion.article
              key={inspiration.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col overflow-hidden rounded-[32px] border border-beige bg-white/90 shadow-soft"
            >
              <img
                src={inspiration.image}
                alt={inspiration.title}
                loading="lazy"
                className="h-72 w-full object-cover"
              />
              <div className="flex flex-col gap-4 px-6 py-6 text-left">
                <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
                  Projet signature
                </span>
                <h3 className="text-2xl font-semibold text-vert-foret">
                  {inspiration.title}
                </h3>
                <p className="text-sm text-gris-brume">{inspiration.description}</p>
                <ul className="flex list-disc flex-col gap-2 pl-4 text-sm text-gris-brume/90">
                  {inspiration.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>
    </>
  );
}


