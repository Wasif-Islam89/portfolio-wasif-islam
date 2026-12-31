import { ArrowRight, Atom, Code2, Monitor } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const SERVICES = [
  {
    id: 'tailwind',
    icon: Monitor,
    iconClass: 'tw',
    title: 'Responsive UI & Web Layouts',
    description:
      'Converting designs and mockups into pixel-perfect responsive web layouts using Tailwind CSS, HTML5, and modern CSS. Fast loading and fluid across all devices.',
    features: [
      'Mobile-first responsive layouts with Tailwind CSS',
      'Modern layout structures with dark and light themes',
      'Smooth interactive states and micro-animations',
      'Cross-browser compatibility for all screen sizes',
      'Accessible and semantic HTML structure',
    ],
  },
  {
    id: 'react',
    icon: Atom,
    iconClass: 'react',
    title: 'React Web Applications',
    description:
      'Single page applications built with React functional components, hooks, and clean state handling. Styled with Tailwind CSS for fluid, maintainable UI architecture.',
    features: [
      'Single page web applications',
      'Reusable component architecture and custom hooks',
      'State handling and props management',
      'Tailwind CSS utility styling inside React',
      'Fast rendering and performance optimization',
    ],
  },
  {
    id: 'frontend',
    icon: Code2,
    iconClass: 'fe',
    title: 'Full Stack & Backend APIs',
    description:
      'Building complete MERN stack solutions with Node.js, Express.js, and MongoDB—connecting secure REST APIs and databases to fast React interfaces.',
    features: [
      'REST API development with Node.js and Express.js',
      'MongoDB schema design and CRUD operations',
      'JWT authentication and role-based access control',
      'Frontend-to-backend integration with async/await',
      'Git and GitHub version control workflow',
    ],
  },
];

export default function Services() {
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const glow = card.querySelector('.service-glow');
    if (!glow) return;
    const rect = card.getBoundingClientRect();
    glow.style.left = `${e.clientX - rect.left - 100}px`;
    glow.style.top = `${e.clientY - rect.top - 100}px`;
  };

  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeading
          tag="What I Offer"
          title="My"
          accent="Services"
          subtitle="Development services to help build and launch your web projects"
        />

        <div className="services-grid">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                className="service-card glass fade-in-up"
                data-service={service.id}
                key={service.id}
                onMouseMove={handleMouseMove}
              >
                <div className="service-glow" aria-hidden="true" />
                <div className={`service-icon-wrap ${service.iconClass}`}>
                  <Icon size={28} aria-hidden="true" />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <ul className="service-list">
                  {service.features.map((feat) => (
                    <li key={feat}>
                      <span className="list-dot" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="service-cta">
                  <span>Get in Touch</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
