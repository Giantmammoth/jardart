export type Product = {
  id: string;
  name: string;
  description: string;
  priceRange?: string;
  image: string;
  category: "poterie" | "sculpture" | "decoration";
  tags?: string[];
};


