import { motion } from "framer-motion";

import { Button } from "@/components/common/Button";
import { heroImage } from "@/assets/images";
import { contentService } from "@/core/services/content-service";

const hero = contentService.getHero();

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Atelier Jard'art"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171B17]/85 via-[#0C130F]/65 to-transparent" />
      </div>
      <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center gap-10 px-4 py-24 md:px-8 md:py-32">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] text-white"
        >
          {hero.eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="max-w-3xl font-heading text-4xl text-white drop-shadow-lg md:text-6xl"
        >
          {hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-xl text-base text-white/80 md:text-lg"
        >
          {hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Button size="lg" variant="primary">
            {hero.ctaPrimary}
          </Button>
          <Button size="lg" variant="outline" className="bg-white/90 backdrop-blur">
            {hero.ctaSecondary}
          </Button>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-white/70"
        >
          {hero.highlightKeywords.map((keyword) => (
            <li
              key={keyword}
              className="rounded-full border border-white/30 bg-white/10 px-4 py-2 backdrop-blur"
            >
              {keyword}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}


