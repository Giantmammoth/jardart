import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Section } from "@/components/common/Section";
import { Textarea } from "@/components/common/Textarea";
import type { ContactMessage } from "@/core/models/contact-message";
import { contactInfo } from "@/data/site-content";

const initialForm: ContactMessage = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const isValid =
    form.name.trim().length > 2 &&
    form.email.includes("@") &&
    form.subject.trim().length > 3 &&
    form.message.trim().length > 10;

  const handleChange =
    (field: keyof ContactMessage) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({
        ...prev,
        [field]: event.target.value,
      }));
    };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValid) return;
    setSubmitted(true);
    setForm(initialForm);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Section id="contact">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6">
          <span className="text-xs uppercase tracking-[0.28em] text-terra-cuite">
            Nous rencontrer
          </span>
          <h2 className="section-title">
            Parlons de votre projet, visitons l&apos;atelier, imaginons votre jardin.
          </h2>
          <p className="text-base text-gris-brume">
            Prenez rendez-vous pour une visite privée de l&apos;atelier ou une consultation
            autour de vos envies botaniques. Nous sommes à votre écoute pour créer des
            scénographies poétiques et durables.
          </p>
          <div className="flex flex-col gap-3 rounded-[24px] border border-beige bg-white/90 px-6 py-6 text-sm">
            <span className="font-semibold uppercase tracking-[0.28em] text-terra-cuite">
              Atelier Jard&apos;art
            </span>
            <span>{contactInfo.address}</span>
            <span>{contactInfo.phone}</span>
            <span>{contactInfo.email}</span>
            <span className="uppercase tracking-[0.28em] text-gris-brume">
              {contactInfo.openingHours}
            </span>
            <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-3xl border border-beige/60">
              <iframe
                src={contactInfo.mapEmbed}
                title="Carte Jard'art"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </div>
        </div>
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-5 rounded-[32px] border border-beige bg-white/95 p-8 shadow-card"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              name="name"
              placeholder="Votre nom"
              value={form.name}
              onChange={handleChange("name")}
              required
            />
            <Input
              name="email"
              placeholder="Votre email"
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              required
            />
            <Input
              name="phone"
              placeholder="Téléphone (facultatif)"
              value={form.phone}
              onChange={handleChange("phone")}
            />
            <Input
              name="subject"
              placeholder="Sujet"
              value={form.subject}
              onChange={handleChange("subject")}
              required
            />
          </div>
          <Textarea
            name="message"
            placeholder="Décrivez vos envies, vos projets, vos inspirations..."
            value={form.message}
            onChange={handleChange("message")}
            required
          />
          <Button type="submit" disabled={!isValid}>
            Envoyer le message
          </Button>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 rounded-full bg-vert-foret/10 px-4 py-3 text-sm text-vert-foret"
            >
              <CheckCircle size={18} />
              Merci ! Nous vous répondrons dans les 48h.
            </motion.div>
          ) : null}
        </motion.form>
      </div>
    </Section>
  );
}


