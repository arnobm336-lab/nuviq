// TODO: replace placeholder pairs with real client product photo -> ad frame pairs.
export type BeforeAfterPair = { id: string; label: string; before: string; after: string; alt: string };
export const beforeAfterPairs: BeforeAfterPair[] = [
  { id: "chair", label: "Chair", before: "/images/before-product.webp", after: "/images/after-product.webp", alt: "Product chair before and after NUVIQ ad production" },
  { id: "shampoo", label: "Shampoo", before: "/images/before-shampoo.webp", after: "/images/after-shampoo.webp", alt: "Shampoo bottle before and after NUVIQ ad production" },
];
