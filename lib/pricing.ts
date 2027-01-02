// Built from existing site pricing (AI Commercial BDT 8,000/12,000/16,000 tiers,
// Pop-up from BDT 5,000, combo Essential 32,000 / Studio Pro 60,000 / Scale 110,000).
// TODO-CONFIRM: multipliers below are placeholders — confirm final prices with Arnob.
export const QUOTE_TYPES = [
  { id: "commercial", label: "Commercial", baseBDT: 8000 },
  { id: "ugc", label: "UGC ad", baseBDT: 5000 },        // TODO-CONFIRM
  { id: "product-film", label: "Product film", baseBDT: 10000 }, // TODO-CONFIRM
  { id: "reel-pack", label: "Reel pack", baseBDT: 15000 },       // TODO-CONFIRM
] as const;
export const QUOTE_LENGTHS = [
  { id: "15s", label: "15s", multiplier: 1 },
  { id: "30s", label: "30s", multiplier: 1.5 },  // TODO-CONFIRM (matches 8,000 -> 12,000 tier)
  { id: "60s", label: "60s", multiplier: 2 },    // TODO-CONFIRM (matches 8,000 -> 16,000 tier)
] as const;
export const QUOTE_SPEEDS = [
  { id: "standard", label: "Standard", multiplier: 1 },
  { id: "priority", label: "Priority", multiplier: 1.2 }, // TODO-CONFIRM (fast delivery +20% add-on)
] as const;
