import { motion } from "framer-motion";

import { Card } from "@/components/common/Card";
import { Section } from "@/components/common/Section";
import { Button } from "@/components/common/Button";
import { contentService } from "@/core/services/content-service";

const creations = contentService.getHighlightedCreations();

export function CreationsSection() {
  return (
    <Section id="creations" subdued>
      <div className="flex flex-col gap-6 text-center">
        <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
          Nos créations
        </span>
        <h2 className="section-title mx-auto max-w-3xl">
          Des pièces façonnées pour sublimer vos espaces et raconter une histoire.
        </h2>
        <p className="mx-auto max-w-2xl text-base text-gris-brume">
          Collections limitées, textures naturelles et palette terreuse pour célébrer
          l&apos;âme artisanale malagasy. Chaque création est pensée pour dialoguer avec la
          végétation.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {creations.map((creation, index) => (
          <motion.div
            key={creation.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card
              accent={index === 0 ? "terra" : index === 1 ? "forest" : "prairie"}
              image={
                <img
                  src={creation.image}
                  alt={creation.name}
                  className="h-full w-full object-cover transition duration-700 hover:scale-110"
                  loading="lazy"
                />
              }
            >
              <div className="flex flex-col gap-3 text-left">
                <span className="text-xs uppercase tracking-[0.28em] text-vert-foret">
                  {creation.category}
                </span>
                <h3 className="text-2xl font-semibold text-vert-foret">{creation.name}</h3>
                <p className="text-sm text-gris-brume">{creation.description}</p>
                <p className="text-sm font-medium text-terra-cuite">{creation.highlight}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center">
        <Button variant="outline" className="border-vert-foret/40 bg-white px-8">
          Voir la galerie complète
        </Button>
      </div>
    </Section>
  );
}


