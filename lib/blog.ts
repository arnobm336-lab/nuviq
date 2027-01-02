export type BlogPost = {
  slug: string; title: string; description: string; date: string; readMins: number;
  sections: { heading: string; body: string[] }[];
};
export const posts: BlogPost[] = [
  {
    slug: "ai-commercial-cost-bangladesh",
    title: "How Much Does an AI Commercial Cost in Bangladesh?",
    description: "AI commercial pricing in Bangladesh explained: AI Commercial from BDT 8,000, TVC from BDT 15,000, pop-up ads from BDT 5,000 — and how it compares to a traditional shoot.",
    date: "2027-01-02", readMins: 4,
    sections: [
      { heading: "The short answer", body: [
        "An AI commercial in Bangladesh typically costs between BDT 5,000 and BDT 30,000 depending on length and format. At NUVIQ AI Studio, a 15–30 second AI Commercial starts from BDT 8,000, an AI OVC from BDT 10,000, an AI TVC from BDT 15,000, and a Pop-up Commercial from BDT 5,000. Brands that need content every month usually choose a combo package, starting from BDT 32,000 per month for videos and statics together.",
        "Every production includes script, storyboard and character consistency development, so the price you see is close to the price you pay — no studio rental, no crew, no model fees on top.",
      ]},
      { heading: "AI ad vs traditional shoot: the real cost difference", body: [
        "A traditional product shoot in Dhaka means studio rent, camera crew, lighting, models, makeup, props and editing. Even a small production easily runs into several lakh taka, and a reshoot means paying most of it again.",
        "An AI commercial removes the shoot entirely. You send product photos, a human director builds the scenes, locks the characters and product details, and an editor finishes every frame. Delivery takes days instead of weeks, and revisions do not require booking a studio again.",
      ]},
      { heading: "What affects the price?", body: [
        "Length is the biggest factor: 15–30 seconds costs less than 45–60 seconds. Format matters too — a TVC made for television is produced to a higher finish than a pop-up ad for social feeds. Complex product accuracy (exact packaging, labels and logos in every frame) and fast delivery are available as add-ons.",
        "If you publish ads every month, a combo package is almost always cheaper per video than ordering one by one, and it keeps your brand's characters and style consistent across campaigns.",
      ]},
      { heading: "How to start", body: [
        "Send one clear photo of your product and tell us what you are selling. We write the script, build the scenes and send the first cut for approval. You can see current prices on our pricing page, or contact us for a fixed quote before we start.",
      ]},
    ],
  },
  {
    slug: "ai-ads-vs-traditional-shoot",
    title: "AI Ads vs Traditional Shoot: Which Is Better for Your Brand?",
    description: "Comparing AI advertising and traditional video shoots on cost, speed, revisions and quality — and when each one makes sense for Bangladeshi brands.",
    date: "2027-01-02", readMins: 4,
    sections: [
      { heading: "Where AI ads win", body: [
        "Speed and cost. An AI commercial goes from product photo to first cut in days, at a fraction of a shoot budget. Revisions are edits, not reshoots. That makes AI ideal for social media ads, product launches, seasonal campaigns and testing several creative directions before committing to one.",
        "Consistency is the other win: the same character, light and product can appear across a whole month of videos and statics, which is hard to maintain across separate shoot days.",
      ]},
      { heading: "Where a traditional shoot still wins", body: [
        "Real people in real places — a factory tour, a founder speaking to camera, a live event — still belong on a real camera. If your brand story depends on documentary truth, shoot it.",
        "Many brands now do both: one hero shoot a year, and AI commercials and reels every month around it.",
      ]},
      { heading: "Do AI ads look fake?", body: [
        "They can, when nobody directs them. Ours are human-directed: characters, light and product details are locked before generation, and an editor finishes every frame. The goal is an ad that looks like a shoot, without one.",
      ]},
    ],
  },
];
