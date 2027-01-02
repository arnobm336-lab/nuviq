// TODO: replace placeholder pairs with real client product photo -> ad frame pairs.
export type BeforeAfterPair = { id: string; label: string; before: string; after: string; alt: string };
export const beforeAfterPairs: BeforeAfterPair[] = [
  { id: "chair", label: "Chair", before: "/images/before-product.webp", after: "/images/after-product.webp", alt: "Product chair before and after NUVIQ ad production" },
  { id: "soap", label: "Soap", before: "/images/film-01.webp", after: "/images/film-06.webp", alt: "Soap product before and after NUVIQ ad production" },
  { id: "hair-oil", label: "Hair Oil", before: "/images/film-03.webp", after: "/images/film-04.webp", alt: "Hair oil product before and after NUVIQ ad production" },
];
