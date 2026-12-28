import Link from "next/link";
export default function Page(){return <><h1 className="dash-h1">Quotations</h1>
 <div className="dash-empty"><h2>No quotations yet.</h2><p>Your quotations will appear here with currency, status and totals.</p>
 <Link href="/contact" className="btn btn-gold">Request a quote ↗</Link></div></>}
