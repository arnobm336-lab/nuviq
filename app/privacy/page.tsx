import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NUVIQ AI Studio collects and uses your information.",
  alternates: { canonical: "https://nuviqaistudio.com/privacy" },
};
export default function PrivacyPage() {
  return (<section className="page-hero"><div className="wrap">
    <p className="eyebrow">Privacy Policy</p>
    <h1 style={{ marginTop: 18 }}>Privacy Policy</h1>
    <p style={{ marginTop: 20, maxWidth: 760 }}>NUVIQ AI Studio collects only the information you share with us — your name, email and project details — to reply to enquiries, deliver productions and manage your account. We never sell your data. For any privacy question, contact info.nuviqaistudio@gmail.com.</p>
  </div></section>);
}
