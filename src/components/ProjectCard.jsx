import { ExternalLink, FolderGit2, Github } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="port-card glass fade-in-up visible">
      <div className="port-card-banner">
        <div className="port-banner-badge">
          <FolderGit2 size={16} aria-hidden="true" />
          <span>{project.categoryLabel}</span>
        </div>
        <div className="port-banner-grid" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="port-info">
        <h3 className="port-title">{project.title}</h3>
        <p className="port-desc">{project.description}</p>

        {project.tech && project.tech.length > 0 && (
          <ul className="port-tech-list" aria-label="Technologies used">
            {project.tech.map((item) => (
              <li key={item} className="port-tech-chip">
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="port-actions">
          <a
            href={project.githubUrl || 'https://github.com/Wasif-Islam89/'}
            className="btn-sm ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={14} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              className="btn-sm primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn-sm primary is-disabled"
              disabled
              title="Live demo link not added yet"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>Live Demo</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
