import Link from "next/link";
export default function Page(){return <><h1 className="dash-h1">Calls</h1>
 <div className="dash-empty"><h2>No calls booked yet.</h2><p>Your booked calls will appear here with date, Dhaka time and status.</p>
 <Link href="/contact" className="btn btn-gold">Book a call ↗</Link></div></>}
