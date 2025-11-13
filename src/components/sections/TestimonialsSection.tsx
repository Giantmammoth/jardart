import { motion } from "framer-motion";

import { Section } from "@/components/common/Section";
import { contentService } from "@/core/services/content-service";

const testimonials = contentService.getTestimonials();

export function TestimonialsSection() {
  return (
    <Section subdued>
      <div className="flex flex-col gap-4 text-center">
        <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
          Témoignages
        </span>
        <h2 className="section-title mx-auto max-w-3xl text-vert-foret">
          Ce que Jard&apos;art inspire à nos clients et partenaires
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial, index) => (
          <motion.blockquote
            key={testimonial.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex flex-col gap-4 rounded-[28px] border border-beige bg-white/90 px-7 py-8 text-left shadow-card"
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
  );
}


