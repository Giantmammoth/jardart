import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Filter } from "lucide-react";

import { Button } from "@/components/common/Button";
import { Section } from "@/components/common/Section";
import { creationCategories } from "@/data/site-content";

const filters = [
  { id: "all", label: "Toutes" },
  { id: "poteries", label: "Poteries" },
  { id: "sculptures", label: "Sculptures" },
  { id: "decor", label: "Décor" },
];

export function GalleryView() {
  const [filter, setFilter] = useState("all");

  const filteredCreations = useMemo(() => {
    if (filter === "all") return creationCategories;
    return creationCategories.filter((creation) => creation.id === filter);
  }, [filter]);

  return (
    <>
      <Section>
        <div className="flex flex-col gap-5 text-center">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            Galerie
          </span>
          <h1 className="section-title mx-auto max-w-4xl">
            Collection Jard&apos;art — matières terreuses, textures végétales et formes
            organiques.
          </h1>
          <p className="mx-auto max-w-2xl text-base text-gris-brume">
            Explorez nos pièces signature et les éditions limitées réalisées avec des
            architectes et paysagistes. Chaque pièce est numérotée et façonnée à la main.
          </p>
        </div>
      </Section>

      <Section subdued>
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs uppercase tracking-[0.28em] text-gris-brume">
              <Filter size={14} />
              Filtrer par univers
            </span>
            {filters.map((item) => (
              <Button
                key={item.id}
                variant={filter === item.id ? "primary" : "outline"}
                size="sm"
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>
          <span className="text-xs uppercase tracking-[0.24em] text-gris-brume">
            {filteredCreations.length} collections
          </span>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filteredCreations.map((creation) => (
              <motion.figure
                key={creation.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-[32px] border border-beige bg-white/90 shadow-soft"
              >
                <img
                  src={creation.image}
                  alt={creation.name}
                  loading="lazy"
                  className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <figcaption className="flex flex-col gap-2 px-6 py-5">
                  <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
                    {creation.name}
                  </span>
                  <p className="text-sm text-gris-brume">{creation.description}</p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </Section>
    </>
  );
}


