import { motion } from "framer-motion";

import { Section } from "@/components/common/Section";
import { Button } from "@/components/common/Button";
import { contentService } from "@/core/services/content-service";

const inspirations = contentService.getGardenInspirations();

export function GardenSection() {
  return (
    <Section id="garden">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div className="flex flex-col gap-5">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            Univers végétal
          </span>
          <h2 className="section-title">
            Inspirez-vous de nos scénographies botaniques pour créer votre oasis.
          </h2>
          <p className="text-base text-gris-brume">
            Jard&apos;art imagine des dialogues entre poteries et végétaux : terrasses
            exotiques, atriums apaisants, patios sensoriels. Composez un espace vivant et
            lumineux, entre terre cuite et feuillage.
          </p>
          <Button variant="primary" className="w-fit">
            Demander un accompagnement
          </Button>
        </div>
        <div className="flex flex-col gap-6">
          {inspirations.map((inspiration, index) => (
            <motion.div
              key={inspiration.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-[28px] border border-beige bg-white shadow-soft"
            >
              <img
                src={inspiration.image}
                alt={inspiration.title}
                loading="lazy"
                className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="flex flex-col gap-3 px-6 py-6">
                <h3 className="text-2xl font-semibold text-vert-foret">
                  {inspiration.title}
                </h3>
                <p className="text-sm text-gris-brume">{inspiration.description}</p>
                <ul className="flex list-disc flex-col gap-1 pl-4 text-sm text-gris-brume/90">
                  {inspiration.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}


