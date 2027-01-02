import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms for working with NUVIQ AI Studio: services, pricing, revisions, delivery and ownership.",
  alternates: { canonical: "https://nuviqaistudio.com/terms" },
};
export default function TermsPage() {
  const sections: [string, string][] = [
    ["1. Services", "NUVIQ AI Studio produces AI commercials, OVC, TVC, pop-up commercials, UGC ads, product photography, logo, banner, packaging and motion design. Every production begins after the brief, price and delivery timeline are confirmed in writing."],
    ["2. Pricing & Payment", "Prices shown on the website are starting prices in BDT unless stated otherwise. The final quote is confirmed before production. Work begins after the agreed advance payment; final files are delivered after full payment unless otherwise agreed in writing."],
    ["3. Revisions", "Each package includes the revision rounds stated on the pricing page. Additional revisions are available as a paid add-on. Revisions cover edits within the approved brief; a new concept is treated as a new production."],
    ["4. Delivery", "Delivery timelines depend on the selected package and add-ons. Fast delivery is available as an add-on. Delays caused by late feedback, missing product photos or incomplete information extend the timeline accordingly."],
    ["5. Client Materials", "You confirm that product photos, logos and brand materials you provide are yours to use. NUVIQ is not responsible for claims arising from materials supplied by the client."],
    ["6. Ownership & Usage", "After full payment, you may use the delivered final files for your brand's marketing. NUVIQ may showcase delivered work in its portfolio unless you request otherwise in writing before production."],
    ["7. AI Production", "Our films and images are produced with AI tools directed and finished by humans. Minor visual variations are a natural part of AI production; character and product consistency development is included as stated in your package."],
    ["8. Cancellation", "If you cancel after production has started, work completed up to that point is chargeable. Monthly combo packages can be paused or cancelled before the next billing cycle."],
    ["9. Contact", "For any question about these terms, contact info.nuviqaistudio@gmail.com or +8801619963669."],
  ];
  return (<section className="page-hero"><div className="wrap">
    <p className="eyebrow">Terms &amp; Conditions</p>
    <h1 style={{ marginTop: 18 }}>Terms &amp; Conditions</h1>
    <div style={{ marginTop: 28, maxWidth: 820, display: "grid", gap: 22 }}>
      {sections.map(([h, p]) => (<div key={h}><h3>{h}</h3><p style={{ marginTop: 8 }}>{p}</p></div>))}
    </div>
  </div></section>);
}
