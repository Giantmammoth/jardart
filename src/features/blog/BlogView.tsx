import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { Section } from "@/components/common/Section";
import { Button } from "@/components/common/Button";
import { contentService } from "@/core/services/content-service";

const articles = contentService.getEditorialArticles();

export function BlogView() {
  return (
    <>
      <Section>
        <div className="flex flex-col gap-4 text-center">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            Magazine Jard&apos;art
          </span>
          <h1 className="section-title">
            Histoires d&apos;atelier, savoir-faire et inspirations végétales.
          </h1>
          <p className="mx-auto max-w-2xl text-base text-gris-brume">
            Chaque mois, nous partageons les coulisses de nos créations, les rencontres
            avec les artisanes, nos voyages botaniques et des conseils pour sublimer votre
            jardin.
          </p>
        </div>
      </Section>

      <Section subdued>
        <div className="grid gap-8 md:grid-cols-2">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col overflow-hidden rounded-[32px] border border-beige bg-white/90 shadow-soft"
            >
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
                className="h-64 w-full object-cover"
              />
              <div className="flex flex-col gap-4 px-6 py-6">
                <span className="text-xs uppercase tracking-[0.28em] text-gris-brume">
                  {article.publishedAt}
                </span>
                <h2 className="text-2xl font-semibold text-vert-foret">{article.title}</h2>
                <p className="text-sm text-gris-brume">{article.excerpt}</p>
                <Button asChild variant="outline" className="mt-auto w-fit">
                  <Link to={`/blog/${article.id}`}>Lire l&apos;article</Link>
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>
    </>
  );
}


