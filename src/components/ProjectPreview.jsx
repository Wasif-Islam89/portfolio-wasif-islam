export default function ProjectPreview({ project }) {
  if (project.comingSoon || !project.image) {
    return (
      <div className="qv-coming-soon">
        <span className="qv-coming-soon-badge">Coming Soon</span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} preview`}
      className="qv-preview-img"
      loading="lazy"
    />
  );
}
