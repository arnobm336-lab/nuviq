import Link from "next/link";
export default function Page(){return <><h1 className="dash-h1">Documents</h1>
 <div className="dash-empty"><h2>No documents yet.</h2><p>Your private files will appear here. Upload, download and delete from here once storage is connected.</p>
 <Link href="/dashboard/profile" className="btn btn-gold">Upload in Profile ↗</Link></div></>}
