export default function SectionHeading({ label, title, accent, description }) {
  return <header className="section-heading"><span className="eyebrow">{label}</span><h2>{title} <span>{accent}</span></h2>{description && <p>{description}</p>}</header>
}
