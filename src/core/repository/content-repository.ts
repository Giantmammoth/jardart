import type { Article } from "@/core/models/article";
import type { GardenTip } from "@/core/models/garden-tip";
import type { Product } from "@/core/models/product";
import {
  blogArticles,
  creationCategories,
  gardenInspirations,
  heroContent,
  testimonials,
} from "@/data/site-content";

export const contentRepository = {
  getHero() {
    return heroContent;
  },
  getCreationCategories(): Product[] {
    return creationCategories.map((category) => {
      const type =
        category.id === "poteries"
          ? "poterie"
          : category.id === "sculptures"
            ? "sculpture"
            : "decoration";

      return {
        id: category.id,
        name: category.name,
        description: category.description,
        image: category.image,
        category: type,
      };
    });
  },
  getGardenInspirations(): GardenTip[] {
    return gardenInspirations.map((inspiration) => ({
      id: inspiration.id,
      title: inspiration.title,
      description: inspiration.description,
      image: inspiration.image,
      steps: inspiration.tips,
    }));
  },
  getTestimonials() {
    return testimonials;
  },
  getBlogArticles(): Article[] {
    return blogArticles.map((article) => ({
      id: article.id,
      title: article.title,
      excerpt: article.excerpt,
      category: article.category,
      image: article.image,
      publishedAt: article.date,
    }));
  },
};


