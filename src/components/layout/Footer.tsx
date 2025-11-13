import { Link } from "react-router-dom";

import { socialLinks } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="bg-vert-foret text-ivoire">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[2fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 text-lg font-heading uppercase tracking-[0.28em]">
              <span className="flex size-12 items-center justify-center rounded-full bg-terra-cuite text-white shadow-soft">
                JA
              </span>
              <span className="flex flex-col leading-none">
                <span>JARD&apos;ART</span>
                <span className="text-xs font-body normal-case tracking-[0.3em] text-beige/80">
                  Art Malagasy & Jardin
                </span>
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-beige">
              Jard&apos;art célèbre la rencontre entre l&apos;argile, la main des
              artisanes malagasy et la luxuriance végétale. Un art de vivre, une poésie
              des matières.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm uppercase tracking-[0.2em]">
            <span className="text-beige/70">Navigation</span>
            <Link className="text-beige transition hover:text-terra-cuite" to="/">
              Accueil
            </Link>
            <Link className="text-beige transition hover:text-terra-cuite" to="/about">
              À propos
            </Link>
            <Link className="text-beige transition hover:text-terra-cuite" to="/gallery">
              Galerie
            </Link>
            <Link className="text-beige transition hover:text-terra-cuite" to="/garden">
              Jardin
            </Link>
            <Link className="text-beige transition hover:text-terra-cuite" to="/blog">
              Magazine
            </Link>
            <Link className="text-beige transition hover:text-terra-cuite" to="/contact">
              Contact
            </Link>
          </div>
          <div className="flex flex-col gap-2 text-sm uppercase tracking-[0.2em]">
            <span className="text-beige/70">Suivez-nous</span>
            {socialLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-beige transition hover:text-terra-cuite"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.24em] text-beige/70 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Jard&apos;art · Tous droits réservés</span>
          <div className="flex flex-wrap gap-4">
            <Link to="/mentions-legales" className="text-beige transition hover:text-terra-cuite">
              Mentions légales
            </Link>
            <Link
              to="/politique-confidentialite"
              className="text-beige transition hover:text-terra-cuite"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}


