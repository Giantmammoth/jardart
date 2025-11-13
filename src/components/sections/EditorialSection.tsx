import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Section } from "@/components/common/Section";
import { contentService } from "@/core/services/content-service";

const articles = contentService.getEditorialArticles();

export function EditorialSection() {
  return (
    <Section>
      <div className="flex flex-col items-start gap-4">
        <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
          Magazine Jard&apos;art
        </span>
        <h2 className="section-title">
          Histoires d&apos;atelier, inspirations végétales et culture malagasy.
        </h2>
        <p className="max-w-2xl text-base text-gris-brume">
          Entrez dans les coulisses de nos créations, rencontrez les artisanes et
          découvrez nos conseils pour créer des jardins poétiques et durables.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {articles.map((article, index) => (
          <motion.article
            key={article.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group flex flex-col overflow-hidden rounded-[32px] border border-beige bg-white/90 shadow-soft transition hover:-translate-y-1"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 inline-flex items-center rounded-full bg-white/90 px-4 py-1 text-xs uppercase tracking-[0.28em] text-terra-cuite shadow-card">
                {article.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-4 px-6 py-6">
              <span className="text-xs uppercase tracking-[0.28em] text-gris-brume">
                {article.publishedAt}
              </span>
              <h3 className="text-2xl font-semibold text-vert-foret">{article.title}</h3>
              <p className="text-sm text-gris-brume">{article.excerpt}</p>
              <Link
                to={`/blog/${article.id}`}
                className="mt-auto inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.28em] text-terra-cuite"
              >
                Lire l&apos;article
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}


