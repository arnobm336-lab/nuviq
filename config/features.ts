// Opt-in design features. Every flag defaults to false; setting a flag to
// false restores the page exactly as before. Override per-flag with
// NEXT_PUBLIC_FEATURE_<UPPER_SNAKE_NAME>=true (e.g. NEXT_PUBLIC_FEATURE_VIEWFINDER_HERO=true).
const flag = (env: string | undefined) => env === "true";
export const features = {
  viewfinderHero: process.env.NEXT_PUBLIC_FEATURE_VIEWFINDER_HERO !== "false", // on by Arnob 2027-01-02
  studioLight: process.env.NEXT_PUBLIC_FEATURE_STUDIO_LIGHT !== "false", // on by Arnob 2027-01-02
  beforeAfter: process.env.NEXT_PUBLIC_FEATURE_BEFORE_AFTER !== "false", // on by Arnob 2027-01-02
  promptStrip: flag(process.env.NEXT_PUBLIC_FEATURE_PROMPT_STRIP), // removed by Arnob 2027-01-03
  bentoServices: flag(process.env.NEXT_PUBLIC_FEATURE_BENTO_SERVICES), // removed by Arnob 2027-01-02
  pinnedProcess: process.env.NEXT_PUBLIC_FEATURE_PINNED_PROCESS !== "false", // on by Arnob 2027-01-02
  quoteCalculator: process.env.NEXT_PUBLIC_FEATURE_QUOTE_CALCULATOR !== "false", // on by Arnob 2027-01-02
  reelsCarousel: flag(process.env.NEXT_PUBLIC_FEATURE_REELS_CAROUSEL), // old 3-phone reels restored 2027-01-03
  caseStack: flag(process.env.NEXT_PUBLIC_FEATURE_CASE_STACK), // removed by Arnob 2027-01-02
  filmGrain: process.env.NEXT_PUBLIC_FEATURE_FILM_GRAIN !== "false", // on by Arnob 2027-01-02
} as const;
export type FeatureName = keyof typeof features;
