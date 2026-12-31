import { useEffect, useRef, useState } from 'react';
import { Github } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import ProjectPreview from '../components/ProjectPreview';
import SectionHeading from '../components/SectionHeading';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('quickview');
  const [inView, setInView] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setAnimKey((prev) => prev + 1);
          setInView(true);
        } else {
          setInView(false);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleTabClick = (categoryId) => {
    setActiveFilter(categoryId);
    if (categoryId === 'quickview') {
      setAnimKey((prev) => prev + 1);
      setInView(true);
    }
  };

  const filteredProjects =
    activeFilter === 'quickview'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section className="section" id="portfolio" ref={sectionRef}>
      <div className="container">
        <SectionHeading
          tag="My Work"
          title="Recent"
          accent="Projects"
          subtitle="A selection of projects that showcase my frontend and React capabilities"
        />

        <div className="portfolio-tabs" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === category.id}
              className={`tab-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => handleTabClick(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {activeFilter === 'quickview' ? (
          <div
            key={animKey}
            className={`qv-train-grid ${inView ? 'is-visible' : ''}`}
            id="portfolio-grid"
          >
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className="qv-train-card glass"
                style={{ '--card-index': index }}
              >
                <div className="qv-train-media">
                  <ProjectPreview project={project} />
                </div>
                <div className="qv-train-body">
                  <h3 className="qv-card-title">{project.title}</h3>
                </div>
              </article>
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="portfolio-grid" id="portfolio-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="portfolio-empty glass fade-in-up visible">
            <p className="portfolio-empty-title">No verified projects in this category yet</p>
            <p className="portfolio-empty-text">
              I am currently organizing and publishing repositories for this category. You can
              explore my latest code and experiments directly on GitHub.
            </p>
            <a
              href="https://github.com/Wasif-Islam89/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sm primary"
            >
              <Github size={15} aria-hidden="true" />
              <span>View GitHub Profile</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
