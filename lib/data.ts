export const services = [
  { slug:"ai-commercial-30s", name:"AI Commercial — 30s", tag:"Most popular", priceBDT:45000, unit:"per film", days:"5–7 days", desc:"A shoot-free TV and social commercial with locked characters, locations and light — directed, edited and graded by humans.", includes:["Concept, script & shot list","Character + location reference sheets","30s master + 15s, 6s & 9:16 cutdowns","Bangla / English voice, music & captions","2 revision rounds"] },
  { slug:"ai-commercial-60s", name:"AI Commercial — 60s", tag:"Brand film", priceBDT:85000, unit:"per film", days:"7–10 days", desc:"Room for a full story arc: launches, brand films and big-screen moments that still ship in days, not weeks.", includes:["Full story concept & script","60s master + 4 cutdowns","Original voice & sound design","Colour grade & mastering","2 revision rounds"] },
  { slug:"ai-ugc", name:"AI UGC Ads", tag:"Performance", priceBDT:15000, unit:"per ad", days:"3–5 days", desc:"Creator-style ads without hiring creators — several hooks and faces so you can test what your audience trusts.", includes:["3 hooks per script","3 AI creators matched to your buyer","Handheld, phone-native look","9:16 + 1:1 versions","Animated captions"] },
  { slug:"product-photoshoot", name:"AI Product Photoshoot", tag:"E-commerce", priceBDT:8000, unit:"per product", days:"2–4 days", desc:"Studio and lifestyle product imagery from one reference photo. No studio, no model, no reshoot.", includes:["10 hero images per product","Lifestyle + studio scenes","Brand-matched models & locations","Upscaled, print-ready files"] },
  { slug:"motion-logo", name:"Motion & Logo Animation", tag:"Identity", priceBDT:18000, unit:"per piece", days:"3–4 days", desc:"Bring your logo to life in 15 seconds — intros, outros, offers and announcements with real polish.", includes:["10–20s animation","16:9, 9:16 & 1:1 formats","Sound sting included","Source file on request"] },
  { slug:"content-partner", name:"Content Partner", tag:"Monthly", priceBDT:65000, unit:"per month", days:"Rolling", desc:"8 videos and 16 statics every month, any mix of services. Pause or cancel any month.", includes:["Any mix of the services above","First cut in 5 days","2 revision rounds per piece","Priority queue"] },
];

// First-load showreel. Paste ANY of these — the player adapts automatically:
//   Vimeo:   "https://vimeo.com/123456789"
//   YouTube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
//   Direct:  "https://…/showreel.mp4" (or .webm, as now)
export const showreel = {
  videoUrl: "/videos/hero-showreel.webm",
  poster: "/images/showreel-poster.webp",
};

// Each work item: set videoUrl to a Vimeo link, a YouTube link, or a direct
// .mp4/.webm URL — mix and match freely, no platform decision needed.
// (vimeoId below is the old field and still works; 76979871 is Vimeo's public
// sample film, used only as a working placeholder.)
export const work = [
  { title:"The Biryani Defence", client:"NUVIQ Original", category:"Brand Films", ratio:"16:9", duration:"0:10", vimeoId:"76979871", poster:"/images/biye-storyboard.webp", service:"AI Commercial" },
  { title:"Launch Film — Hero Product", client:"Consumer Brand", category:"Commercials", ratio:"16:9", duration:"0:30", vimeoId:"76979871", poster:"https://nuviq-portfolio-zrmq.vercel.app/images/project-analytics-dashboard.jpg", service:"AI Commercial 30s" },
  { title:"Creator Review Series", client:"Beauty Brand", category:"UGC", ratio:"9:16", duration:"0:24", vimeoId:"76979871", poster:"https://nuviq-portfolio-zrmq.vercel.app/images/services-panel.jpg", service:"AI UGC Ads" },
  { title:"Product in Another World", client:"E-commerce", category:"Product Films", ratio:"16:9", duration:"0:15", vimeoId:"76979871", poster:"https://nuviq-portfolio-zrmq.vercel.app/images/project-automation-system.jpg", service:"Product Photoshoot" },
  { title:"Award Night Ident", client:"Events", category:"Motion", ratio:"16:9", duration:"0:12", vimeoId:"76979871", poster:"https://nuviq-portfolio-zrmq.vercel.app/images/work-hero.jpg", service:"Motion & Logo" },
  { title:"Founder Story", client:"Startup", category:"Brand Films", ratio:"16:9", duration:"1:00", vimeoId:"76979871", poster:"https://nuviq-portfolio-zrmq.vercel.app/images/project-analytics-dashboard.jpg", service:"AI Commercial 60s" },
];

// Landing page image slide (poster strip) extra images, WebP
export const slideImages = [
  "/images/slide-1.webp",
  "/images/slide-2.webp",
  "/images/slide-3.webp",
  "/images/slide-4.webp",
  "/images/slide-5.webp",
  "/images/slide-6.webp",
  "/images/slide-7.webp",
];

export const processSteps = [
  ["01","Brief","A 15-minute call and one photo of the product, the model or you."],
  ["02","Concept & script","We send the idea, hooks and script for approval before anything is generated."],
  ["03","Production","Characters and locations are locked on reference sheets, then generated, voiced and scored."],
  ["04","Review","You see the first cut and mark changes. Two revision rounds on every piece."],
  ["05","Delivery","Final files in every format you need — licensed, captioned and yours to run anywhere."],
];
