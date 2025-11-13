import { motion } from "framer-motion";

import { Section } from "@/components/common/Section";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { contentService } from "@/core/services/content-service";
import { contactInfo } from "@/data/site-content";

const atelierTimeline = [
  {
    year: "2010",
    title: "Création de l'atelier",
    description:
      "Lancement de Jard'art par deux artisanes passionnées de terre cuite et de botanique, dans le quartier historique d'Ampasanimalo.",
  },
  {
    year: "2015",
    title: "Rencontres botaniques",
    description:
      "Ouverture du jardin expérimental pour tester des compositions végétales et associer plantes tropicales et poteries.",
  },
  {
    year: "2022",
    title: "Jard'art Studio",
    description:
      "Déploiement du studio créatif pour accompagner les architectes d'intérieur et paysagistes sur des projets sur-mesure.",
  },
];

const team = [
  {
    name: "Sahondra",
    role: "Maître potière",
    image: "https://www.figma.com/api/mcp/asset/5f6e4db5-5d1d-4c89-8b2a-4b23d670ae2a",
  },
  {
    name: "Tiana",
    role: "Designer végétale",
    image: "https://www.figma.com/api/mcp/asset/70561e00-1d60-47a5-9c2f-68c9b2a444ef",
  },
  {
    name: "Alex",
    role: "Curateur artistique",
    image: "https://www.figma.com/api/mcp/asset/ea7f823f-a7e2-4d2d-a162-7a6ea7a3d611",
  },
];

const testimonials = contentService.getTestimonials();

export function AboutView() {
  return (
    <>
      <Section>
        <div className="flex flex-col gap-5 text-center">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            L&apos;atelier
          </span>
          <h1 className="section-title mx-auto max-w-3xl">
            Jard&apos;art, l&apos;art de faire vibrer la terre, la main et le végétal.
          </h1>
          <p className="mx-auto max-w-3xl text-base text-gris-brume">
            Depuis Antananarivo, nous célébrons les savoir-faire malagasy et la poésie des
            matières naturelles. Au quotidien, l&apos;atelier réunit artisanes, designers
            végétaux et artistes pour créer des pièces uniques et sur-mesure.
          </p>
        </div>
      </Section>

      <Section subdued>
        <div className="grid gap-6 md:grid-cols-3">
          {atelierTimeline.map((item) => (
            <Card key={item.year} accent="terra" className="text-left">
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-terra-cuite">
                {item.year}
              </span>
              <h3 className="text-2xl font-semibold text-vert-foret">{item.title}</h3>
              <p className="text-sm text-gris-brume">{item.description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
              Notre équipe
            </span>
            <h2 className="section-title">
              Une famille d&apos;artisans, artistes et botanistes engagés.
            </h2>
            <p className="text-base text-gris-brume">
              Chacun apporte sa sensibilité : la maîtrise du tournage, l&apos;œil pour les
              textures, l&apos;intuition botanique. Ensemble, nous façonnons un univers où
              le végétal dialogue avec des formes organiques et des patines profondes.
            </p>
            <Button variant="primary" className="w-fit">
              Organiser une visite de l&apos;atelier
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <motion.figure
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col overflow-hidden rounded-[28px] border border-beige bg-white/90 shadow-soft"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-48 w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="flex flex-col gap-2 px-5 py-4 text-center">
                  <span className="text-base font-semibold text-vert-foret">
                    {member.name}
                  </span>
                  <span className="text-xs uppercase tracking-[0.28em] text-gris-brume">
                    {member.role}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </Section>

      <Section subdued>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <motion.blockquote
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-4 rounded-[28px] border border-beige bg-white/90 px-7 py-8 shadow-card"
            >
              <p className="text-lg italic text-gris-pierre">“{testimonial.message}”</p>
              <span className="text-sm font-semibold uppercase tracking-[0.28em] text-terra-cuite">
                {testimonial.author}
              </span>
              <span className="text-xs uppercase tracking-[0.28em] text-gris-brume">
                {testimonial.role}
              </span>
            </motion.blockquote>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="flex flex-col gap-4">
            <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
              S&apos;engager avec Jard&apos;art
            </span>
            <h2 className="section-title">Un accompagnement sur-mesure pour vos projets</h2>
            <p className="text-base text-gris-brume">
              Architectes, hôtels, concept stores : nous vous accompagnons pour imaginer
              des pièces exclusives et des scénographies végétales complètes.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <Card accent="prairie">
                <h3 className="text-lg font-semibold text-vert-foret">
                  Conseil & direction artistique
                </h3>
                <p className="text-sm text-gris-brume">
                  Moodboards, palettes matières & végétales, croquis et suivi de production.
                </p>
              </Card>
              <Card accent="terra">
                <h3 className="text-lg font-semibold text-vert-foret">
                  Production sur-mesure
                </h3>
                <p className="text-sm text-gris-brume">
                  Façonnage de pièces uniques, finitions personnalisées, logistique dédiée.
                </p>
              </Card>
            </div>
          </div>
          <div className="rounded-[32px] border border-beige bg-white/90 p-8 shadow-card">
            <h3 className="text-xl font-semibold text-vert-foret">
              Contact dédié aux collaborations
            </h3>
            <p className="mt-3 text-sm text-gris-brume">
              {contactInfo.email}
              <br />
              {contactInfo.phone}
            </p>
            <Button variant="outline" className="mt-6 w-fit">
              Discuter d&apos;un projet
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}


