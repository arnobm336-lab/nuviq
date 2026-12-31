export default function Loading() {
  return (<section className="page-hero"><div className="wrap" aria-busy="true">
    <div className="skel skel-eyebrow" /><div className="skel skel-title" /><div className="skel skel-title short" />
    <div className="skel-grid">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="skel skel-card" />)}</div>
  </div></section>);
}
