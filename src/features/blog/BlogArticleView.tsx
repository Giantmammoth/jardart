import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/common/Button";
import { Section } from "@/components/common/Section";
import { blogArticles } from "@/data/site-content";

export function BlogArticleView() {
  const { articleId } = useParams();

  const article = useMemo(
    () => blogArticles.find((item) => item.id === articleId),
    [articleId],
  );

  if (!article) {
    return (
      <Section>
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="section-title">Article introuvable</h1>
          <p className="text-base text-gris-brume">
            L&apos;article recherché n&apos;est plus disponible ou a été déplacé.
          </p>
          <Button asChild variant="primary">
            <Link to="/blog">Retour au magazine</Link>
          </Button>
        </div>
      </Section>
    );
  }

  return (
    <>
      <Section>
        <div className="flex flex-col gap-4">
          <Button asChild variant="ghost" className="w-fit">
            <Link to="/blog" className="inline-flex items-center gap-2">
              <ArrowLeft size={16} />
              Retour au magazine
            </Link>
          </Button>
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            {article.category}
          </span>
          <h1 className="section-title max-w-3xl">{article.title}</h1>
          <span className="text-xs uppercase tracking-[0.28em] text-gris-brume">
            {article.date}
          </span>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-start">
          <div className="flex flex-col gap-6">
            <img
              src={article.image}
              alt={article.title}
              loading="lazy"
              className="h-auto w-full rounded-[32px] object-cover"
            />
            <div className="flex flex-col gap-4 text-base text-gris-pierre">
              <p>
                Jard&apos;art perpétue les savoir-faire traditionnels tout en insufflant
                une esthétique résolument contemporaine. Dans notre atelier, chaque pièce
                est tournée, sculptée et patinée selon des gestes précis hérités des
                artisanes malagasy.
              </p>
              <p>
                Nous expérimentons des émaux naturels, des textures inspirées par les
                paysages de Madagascar et des motifs géométriques rappelant les tissus
                traditionnels. L&apos;argile devient un terrain de jeu, et chaque cuisson
                révèle une patine unique.
              </p>
              <p>
                Dans cette série, nous avons imaginé des poteries pleines de douceur,
                destinées à accueillir des compositions végétales hautes en couleur : fougères,
                palmiers, philodendrons et plantes aromatiques. En mariant textures rugueuses
                et émaux satinés, nous cherchons un équilibre entre sophistication et nature.
              </p>
            </div>
          </div>
          <aside className="flex flex-col gap-5 rounded-[28px] border border-beige bg-white/90 p-7 shadow-soft">
            <h2 className="text-lg font-semibold text-vert-foret">À retenir</h2>
            <ul className="flex list-disc flex-col gap-3 pl-5 text-sm text-gris-brume">
              <li>
                Production locale et durable : argiles malagasy, cuisson optimisée, émaux
                naturels.
              </li>
              <li>
                Dialogue terre & plantes : chaque poterie est conçue avec un végétal en tête.
              </li>
              <li>
                Sur-mesure possible pour architectes, paysagistes et espaces culturels.
              </li>
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}


