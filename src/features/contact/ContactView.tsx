import { ContactSection } from "@/components/sections/ContactSection";
import { Section } from "@/components/common/Section";
import { Button } from "@/components/common/Button";
import { socialLinks } from "@/data/site-content";

export function ContactView() {
  return (
    <>
      <Section>
        <div className="flex flex-col gap-4 text-center">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            Contact
          </span>
          <h1 className="section-title">
            Un projet, une visite d&apos;atelier, une collaboration artistique ?
          </h1>
          <p className="mx-auto max-w-2xl text-base text-gris-brume">
            Notre équipe vous accompagne pour imaginer des scénographies végétales, des
            pièces sur-mesure ou des événements. Contactez-nous ou rencontrez-nous à
            l&apos;atelier Jard&apos;art à Antananarivo.
          </p>
        </div>
      </Section>

      <ContactSection />

      <Section subdued>
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            Suivez l&apos;atelier
          </span>
          <p className="max-w-2xl text-base text-gris-brume">
            Atelier en stories, coulisses des cuissons, carnets d&apos;inspiration, tutoriels
            jardin — rejoignez-nous sur les réseaux sociaux.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {socialLinks.map((link) => (
              <Button key={link.id} variant="outline" asChild>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </Button>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}


