export default function SectionHeading({ tag, title, accent, subtitle }) {
  return (
    <div className="section-header fade-in-up">
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">
        {title} <span className="gradient-text">{accent}</span>
      </h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}
