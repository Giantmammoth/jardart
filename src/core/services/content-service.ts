import type { Article } from "@/core/models/article";
import type { GardenTip } from "@/core/models/garden-tip";
import type { Product } from "@/core/models/product";
import { contentRepository } from "@/core/repository/content-repository";

export type HighlightedCreation = Product & {
  highlight: string;
};

export const contentService = {
  getHero() {
    const hero = contentRepository.getHero();
    return {
      ...hero,
      highlightKeywords: ["terre cuite", "savoir-faire", "botanique"],
    };
  },
  getHighlightedCreations(): HighlightedCreation[] {
    return contentRepository.getCreationCategories().map((creation, index) => ({
      ...creation,
      highlight:
        index === 0
          ? "Sculptée à la main, cuite au feu de bois."
          : index === 1
            ? "Motifs inspirés des zafimaniry."
            : "Textures naturelles, pigments végétaux.",
    }));
  },
  getGardenInspirations(): GardenTip[] {
    return contentRepository.getGardenInspirations();
  },
  getEditorialArticles(): Article[] {
    return contentRepository.getBlogArticles();
  },
  getTestimonials() {
    return contentRepository.getTestimonials();
  },
};


