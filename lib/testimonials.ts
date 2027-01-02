// Replace with real, approved client testimonials only. Do not use invented quotes or generated/stock faces as real customers.
// TODO: Add Review/AggregateRating JSON-LD only after real, verified reviews are in.
export type Testimonial = {
  id: string; quote: string; name: string; role: string; brand: string;
  avatar: string | null; result: string;
};
export const testimonials: Testimonial[] = [
  { id: "t1", quote: "We used to wait weeks and spend on a full shoot for every launch. Nuviq sent our first cut in [X] days, and it looked like we had hired a studio.",
    name: "[CLIENT NAME]", role: "[ROLE]", brand: "[BRAND]", avatar: null, result: "First cut in [X] days" },
  { id: "t2", quote: "Our product looked exactly like the real thing, and every change was handled fast. We now run the ad across our social pages every day.",
    name: "[CLIENT NAME]", role: "[ROLE]", brand: "[BRAND]", avatar: null, result: "[RESULT]" },
  { id: "t3", quote: "All they needed was one photo and a short call. The ad felt premium and cost far less than a shoot.",
    name: "[CLIENT NAME]", role: "[ROLE]", brand: "[BRAND]", avatar: null, result: "[RESULT]" },
];
