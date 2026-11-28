export default function SectionTitle({ number, eyebrow, title, description, headingId }) {
  return (
    <div className="section-title">
      <p className="section-kicker">{number && <span>{number}</span>}{eyebrow}</p>
      <h2 id={headingId}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
