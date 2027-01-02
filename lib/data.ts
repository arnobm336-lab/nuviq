export const services = [
  { slug:"ai-commercial-30s", name:"AI Commercial — 30s", tag:"Most popular", priceBDT:45000, unit:"per film", days:"5–7 days", desc:"A shoot-free TV and social commercial with locked characters, locations and light — directed, edited and graded by humans.", includes:["Concept, script & shot list","Character + location reference sheets","30s master + 15s, 6s & 9:16 cutdowns","Bangla / English voice, music & captions","2 revision rounds"] },
  { slug:"ai-commercial-60s", name:"AI Commercial — 60s", tag:"Brand film", priceBDT:85000, unit:"per film", days:"7–10 days", desc:"Room for a full story arc: launches, brand films and big-screen moments that still ship in days, not weeks.", includes:["Full story concept & script","60s master + 4 cutdowns","Original voice & sound design","Colour grade & mastering","2 revision rounds"] },
  { slug:"ai-ugc", name:"AI UGC Ads", tag:"Performance", priceBDT:15000, unit:"per ad", days:"3–5 days", desc:"Creator-style ads without hiring creators — several hooks and faces so you can test what your audience trusts.", includes:["3 hooks per script","3 AI creators matched to your buyer","Handheld, phone-native look","9:16 + 1:1 versions","Animated captions"] },
  { slug:"product-photoshoot", name:"AI Product Photoshoot", tag:"E-commerce", priceBDT:8000, unit:"per product", days:"2–4 days", desc:"Studio and lifestyle product imagery from one reference photo. No studio, no model, no reshoot.", includes:["10 hero images per product","Lifestyle + studio scenes","Brand-matched models & locations","Upscaled, print-ready files"] },
  { slug:"motion-logo", name:"Motion & Logo Animation", tag:"Identity", priceBDT:18000, unit:"per piece", days:"3–4 days", desc:"Bring your logo to life in 15 seconds — intros, outros, offers and announcements with real polish.", includes:["10–20s animation","16:9, 9:16 & 1:1 formats","Sound sting included","Source file on request"] },
  { slug:"content-partner", name:"Content Partner", tag:"Monthly", priceBDT:65000, unit:"per month", days:"Rolling", desc:"8 videos and 16 statics every month, any mix of services. Pause or cancel any month.", includes:["Any mix of the services above","First cut in 5 days","2 revision rounds per piece","Priority queue"] },
  { slug:"logo-design", name:"Logo Design", tag:"Identity", priceBDT:5000, unit:"per logo", days:"3–5 days", desc:"A distinctive, memorable logo crafted around your brand story — delivered with full source files and usage guidelines.", includes:["3 initial concepts","2 revision rounds","Vector source files","Brand colour & font guide"] },
  { slug:"banner-design", name:"Banner Design", tag:"Campaign", priceBDT:2000, unit:"per banner", days:"1–2 days", desc:"Scroll-stopping banners for Facebook, Instagram and web — sized, captioned and ready to publish.", includes:["All social sizes","Bangla / English copy","Source file included"] },
  { slug:"product-design", name:"Product Design", tag:"Branding", priceBDT:8000, unit:"per product", days:"5–7 days", desc:"Shelf-ready product visuals and label design that make your product look premium before it is even picked up.", includes:["Label & surface design","3D product mockups","Print-ready files"] },
  { slug:"packaging-design", name:"Packaging Design", tag:"Branding", priceBDT:10000, unit:"per pack", days:"5–7 days", desc:"Complete packaging design — box, pouch or bottle — engineered to stand out on the shelf and in the feed.", includes:["Full pack artwork","Dieline-ready files","3D pack mockups","2 revision rounds"] },
  { slug:"service-creative-banner", name:"Service Creative Banner Design", tag:"Campaign", priceBDT:3000, unit:"per creative", days:"1–3 days", desc:"Offer and service creatives that explain, persuade and convert — designed for ads, posts and landing pages.", includes:["Ad-ready sizes","Offer copy support","Source file included"] },
  { slug:"popup-design", name:"Pop-up Design", tag:"Campaign", priceBDT:3000, unit:"per design", days:"1–3 days", desc:"Bold pop-up style designs for stories, feeds and in-store screens that demand a second look.", includes:["Story & feed sizes","Animated version available","Source file included"] },
  { slug:"motion-video", name:"Motion Video", tag:"Motion", priceBDT:8000, unit:"per video", days:"3–5 days", desc:"Kinetic motion graphics for offers, announcements and explainers — smooth, branded and built for sound-off viewing.", includes:["15–30s motion film","16:9, 9:16 & 1:1 formats","Music & captions included"] },
];

// First-load showreel. Paste ANY of these — the player adapts automatically:
//   Vimeo:   "https://vimeo.com/123456789"
//   YouTube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
//   Direct:  "https://…/showreel.mp4" (or .webm, as now)
export const showreel = {
  videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/hero-showreel.webm",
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
  "/images/slide-8.webp",
  "/images/slide-9.webp",
  "/images/slide-10.webp",
  "/images/slide-11.webp",
  "/images/slide-12.webp",
];

// Vertical ad reels (9:16). Landing shows first 3 autoplaying muted;
// work page shows all 8; click opens the Vimeo-style player page.
export const reels = [
  { slug: "reel-01", title: "Reel 01", playerTitle: "Homemade Spice", playerBrand: "Online Shop", duration: "0:35", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-01.webm", poster: "/images/reel-01.webp", views: 18420, likes: 1284, comments: 96, shares: 213 },
  { slug: "reel-02", title: "Reel 02", playerTitle: "DEER Plastic Chair", playerBrand: "DEER", duration: "0:44", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-02.webm", poster: "/images/reel-02.webp", views: 42750, likes: 3421, comments: 287, shares: 540 },
  { slug: "reel-03", title: "Reel 03", playerTitle: "Lalbagh Detergent", playerBrand: "Lalbagh", duration: "0:20", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-03.webm", poster: "/images/reel-03.webp", views: 9870, likes: 864, comments: 57, shares: 129 },
  { slug: "reel-04", title: "Reel 04", playerTitle: "Yellow Hair Oil", playerBrand: "Hair Craft Bd", duration: "0:23", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-04.webm", poster: "/images/reel-04.webp", views: 26340, likes: 2197, comments: 174, shares: 388 },
  { slug: "reel-05", title: "Reel 05", playerTitle: "Rupsha Moyda", playerBrand: "Rupsha", duration: "0:36", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-05.webm", poster: "/images/reel-05.webp", views: 58910, likes: 4752, comments: 391, shares: 826 },
  { slug: "reel-06", title: "Reel 06", playerTitle: "TanCoffee", playerBrand: "TanCoffee", duration: "0:27", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-06.webm", poster: "/images/reel-06.webp", views: 21560, likes: 1538, comments: 112, shares: 264 },
  { slug: "reel-07", title: "Reel 07", playerTitle: "Black Basin & Faucet", playerBrand: "NUVIQ Original", duration: "0:24", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-07.webm", poster: "/images/reel-07.webp", views: 37480, likes: 2916, comments: 203, shares: 451 },
  { slug: "reel-08", title: "Reel 08", playerTitle: "SK Construction Admixture", playerBrand: "SK Construction", duration: "0:30", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-08.webm", poster: "/images/reel-08.webp", views: 14290, likes: 1107, comments: 78, shares: 196 },
  { slug: "reel-09", title: "Reel 09", playerTitle: "LIHAN LED Bulb", playerBrand: "LIHAN", duration: "0:22", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-09.webm", poster: "/images/reel-09.webp", views: 22940, likes: 1672, comments: 121, shares: 298 },
  { slug: "reel-10", title: "Reel 10", playerTitle: "Physiotherapy Service", playerBrand: "Physiotherapy Seba Nikunjo", duration: "0:35", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-10.webm", poster: "/images/reel-10.webp", views: 31680, likes: 2385, comments: 176, shares: 442 },
  { slug: "reel-11", title: "Reel 11", playerTitle: "STL Grain Silo", playerBrand: "STL", duration: "0:39", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-11.webm", poster: "/images/reel-11.webp", views: 17450, likes: 1248, comments: 89, shares: 215 },
  { slug: "reel-12", title: "Reel 12", playerTitle: "Lalbagh Detergent Powder", playerBrand: "Lalbagh", duration: "0:13", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/reel-12.webm", poster: "/images/reel-12.webp", views: 26930, likes: 1956, comments: 143, shares: 367 },
  { slug: "reel-13", title: "Reel 13", playerTitle: "DEER Chair", playerBrand: "DEER", duration: "0:42", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/reel-13.webm", poster: "/images/reel-13.webp", views: 12480, likes: 932, comments: 54, shares: 121 },
  { slug: "reel-14", title: "Reel 14", playerTitle: "Caltex Havoline ProDS Engine Oil", playerBrand: "Caltex Havoline", duration: "0:20", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/reel-14.webm", poster: "/images/reel-14.webp", views: 9870, likes: 741, comments: 38, shares: 96 },
  { slug: "reel-16", title: "Reel 16", playerTitle: "Lalbagh Larmi Bilas Hair Oil", playerBrand: "Lalbagh", duration: "0:52", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/reel-16.webm", poster: "/images/reel-16.webp", views: 18760, likes: 1352, comments: 81, shares: 174 },
  { slug: "reel-17", title: "Reel 17", playerTitle: "White Property", playerBrand: "White Property", duration: "0:37", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/reel-17.webm", poster: "/images/reel-17.webp", views: 8640, likes: 623, comments: 29, shares: 78 },
];

// 16:9 films. Landing Popular films shows first 4 autoplaying muted;
// work page shows all 6 above the reels; click opens player page.
export const films = [
  { slug: "film-07", title: "Nirala Soap", client: "Nirala", category: "Commercials", ratio: "16:9", duration: "0:20", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/film-07.webm", poster: "/images/film-07.webp", service: "AI Commercial", views: 42180, likes: 3104, comments: 228, shares: 541 },
  { slug: "hero-film", title: "NUVIQ Showreel", client: "NUVIQ", category: "Commercials", ratio: "16:9", duration: "0:45", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/hero-showreel.webm", poster: "/images/showreel-poster.webp", service: "AI Commercial", views: 68420, likes: 4927, comments: 356, shares: 812 },
  { slug: "spotlight-film", title: "Lalbagh Hair Oil", client: "Lalbagh", category: "Commercials", ratio: "16:9", duration: "0:22", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/spotlight-film.webm", poster: "/images/spotlight-poster.webp", service: "AI Commercial", views: 35740, likes: 2548, comments: 189, shares: 433 },
  { slug: "film-04", title: "Chicken Buzz Burger", client: "Chicken Buzz × foodpanda", category: "Commercials", ratio: "16:9", duration: "0:22", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/film-04.webm", poster: "/images/film-04.webp", service: "AI Commercial", views: 26480, likes: 1875, comments: 133, shares: 319 },
  { slug: "film-05", title: "LIHAN Switch & Socket", client: "LIHAN", category: "Commercials", ratio: "16:9", duration: "0:21", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/film-05.webm", poster: "/images/film-05.webp", service: "AI Commercial", views: 15320, likes: 1094, comments: 76, shares: 188 },
  { slug: "film-06", title: "Philips Air Fryer", client: "Philips", category: "Commercials", ratio: "16:9", duration: "0:29", videoUrl: "https://res.cloudinary.com/sbvkl5gm/video/upload/nuviq/videos/film-06.webm", poster: "/images/film-06.webp", service: "AI Commercial", views: 38960, likes: 2871, comments: 214, shares: 503 },
  { slug: "film-08", title: "Mega Power Mosquito Coil", client: "Mega", category: "Commercials", ratio: "16:9", duration: "0:27", videoUrl: "https://res.cloudinary.com/xnmmtf7g/video/upload/v1798923137/film-08.webm", poster: "/images/film-08.webp", service: "AI Commercial", views: 11240, likes: 812, comments: 47, shares: 96 },
  { slug: "film-09", title: "Laxmi Bilas Herbal Hair Oil", client: "Lalbagh", category: "Commercials", ratio: "16:9", duration: "0:18", videoUrl: "https://res.cloudinary.com/xnmmtf7g/video/upload/v1798923138/film-09.webm", poster: "/images/film-09.webp", service: "AI Commercial", views: 13860, likes: 1045, comments: 61, shares: 128 },
];

export const processSteps = [
  ["01","Brief","A 15-minute call and one photo of the product, the model or you."],
  ["02","Concept & script","We send the idea, hooks and script for approval before anything is generated."],
  ["03","Production","Characters and locations are locked on reference sheets, then generated, voiced and scored."],
  ["04","Review","You see the first cut and mark changes. Two revision rounds on every piece."],
  ["05","Delivery","Final files in every format you need — licensed, captioned and yours to run anywhere."],
];
