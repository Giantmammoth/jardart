export type CreationCategory = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export type GardenInspiration = {
  id: string;
  title: string;
  description: string;
  image: string;
  tips: string[];
};

export type Testimonial = {
  id: string;
  author: string;
  role: string;
  message: string;
};

export type BlogArticle = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
};

export const heroContent = {
  eyebrow: "Art Malagasy & Jardin",
  title: "Jard'art, l'équilibre entre la terre, la main et le végétal.",
  description:
    "Des poteries façonnées à la main, des sculptures d'argile, des inspirations végétales. Jard'art cultive l'art de vivre malagasy, entre tradition, créativité et nature luxuriante.",
  ctaPrimary: "Découvrir nos créations",
  ctaSecondary: "Explorer notre univers",
};

export const creationCategories: CreationCategory[] = [
  {
    id: "poteries",
    name: "Poteries Signature",
    description:
      "Céramiques sculptées à la main, aux courbes organiques et aux nuances de terre cuite inspirées des paysages malagasy.",
    image:
      "https://images.unsplash.com/photo-1523419409543-0c1df022bdd4?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "sculptures",
    name: "Sculptures d'Argile",
    description:
      "Pièces artistiques mettant en lumière la culture malagasy, les motifs géométriques et l'héritage ancestral des artisanes.",
    image:
      "https://images.unsplash.com/photo-1556918138-3057ced860f9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "decor",
    name: "Objets de Décoration",
    description:
      "Vases, suspensions, photophores et objets de poésie pour habiller vos espaces avec la douceur de la terre et de la nature.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
];

export const gardenInspirations: GardenInspiration[] = [
  {
    id: "terrasse",
    title: "Terrasse Botanique",
    description:
      "Composez un jardin suspendu mêlant poteries vernissées et fougères tropicales, propice aux douces soirées malgaches.",
    image:
      "https://images.unsplash.com/photo-1445510861639-5651173bc5d5?auto=format&fit=crop&w=1200&q=80",
    tips: [
      "Alterner niveaux de poteries pour donner du rythme.",
      "Associer plantes aromatiques et fleurs colorées pour le parfum.",
      "Utiliser des suspensions en raphia pour un esprit artisanal.",
    ],
  },
  {
    id: "atrium",
    title: "Atrium Terre & Feuillage",
    description:
      "Un espace intérieur baigné de lumière où l'argile rencontre les feuilles tropicales, pour un havre de calme et de créativité.",
    image:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    tips: [
      "Miser sur des pots en terre cuite brute pour laisser respirer les racines.",
      "Disposer des galets et graviers ocres pour rappeler la terre malagasy.",
      "Créer une micro-forêt avec des plantes de hauteurs variées.",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    author: "Lalao Rabeharisoa",
    role: "Paysagiste, Antananarivo",
    message:
      "Les pièces Jard'art ré-enchantent mes projets. Elles portent une histoire, une chaleur authentique, et rendent chaque jardin unique.",
  },
  {
    id: "2",
    author: "Noah Randriamanana",
    role: "Collectionneur d'art",
    message:
      "La finesse du travail artisanal, la palette terreuse et la noblesse des matériaux font de chaque poterie une œuvre à part entière.",
  },
];

export const blogArticles: BlogArticle[] = [
  {
    id: "atelier",
    title: "Dans l'atelier des artisanes de Sambaina",
    excerpt:
      "Découvrez le quotidien des femmes qui façonnent les poteries Jard'art, entre gestuelle ancestrale et innovations durables.",
    category: "Rencontre",
    date: "12 septembre 2025",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "jardin",
    title: "Composer un coin jungle en appartement",
    excerpt:
      "Nos conseils pour marier plantes tropicales, poteries vernissées et textures naturelles afin de créer un oasis urbain.",
    category: "Inspiration",
    date: "28 août 2025",
    image:
      "https://images.unsplash.com/photo-1483794344563-d27a8d18014e?auto=format&fit=crop&w=1200&q=80",
  },
];

export const socialLinks = [
  { id: "instagram", label: "Instagram", href: "https://instagram.com/jardart" },
  { id: "facebook", label: "Facebook", href: "https://facebook.com/jardart" },
  { id: "pinterest", label: "Pinterest", href: "https://pinterest.com/jardart" },
];

export const contactInfo = {
  address: "Atelier Jard'art, Lot II H 45 Ampasanimalo, Antananarivo",
  phone: "+261 34 00 000 00",
  email: "contact@jardart.mg",
  openingHours: "Ouvert du mardi au samedi, 9h - 18h",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3947.22952701369!2d47.5232732760829!3d-18.910012112089492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x21f07d5bc49f17a1%3A0x58fc2107c7040d88!2sAntananarivo!5e0!3m2!1sfr!2smg!4v1699900000000!5m2!1sfr!2smg",
};


