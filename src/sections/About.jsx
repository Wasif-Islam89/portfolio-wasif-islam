import { Atom, Database, Server } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const CHIPS = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JavaScript'];

const EXPERTISE = [
  {
    icon: Atom,
    variant: 'react',
    title: 'React & Frontend Development',
    description: 'Single page applications, Tailwind CSS, reusable components, and responsive UI',
  },
  {
    icon: Server,
    variant: 'tw',
    title: 'Node.js & Express.js APIs',
    description: 'RESTful backend services, authentication, routing, and server-side logic',
  },
  {
    icon: Database,
    variant: 'fe',
    title: 'MongoDB & Database Design',
    description: 'Schema modeling, CRUD operations, data validation, and full-stack integration',
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading
          tag="Who I Am"
          title="About"
          accent="Me"
          subtitle="A bit about my background and how I build full-stack web applications"
        />

        <div className="about-grid fade-in-up">
          <div className="about-visual">
            <div className="avatar-frame">
              <div className="avatar-glow" aria-hidden="true" />
              <div className="avatar-inner">
                <img
                  src="assets/wasifislam.jpg"
                  alt="Wasif Islam — Full Stack MERN Developer"
                  className="avatar-photo"
                />
              </div>
              <span className="avatar-badge">Focus</span>
            </div>

            <div className="about-chips">
              {CHIPS.map((chip) => (
                <span className="chip" key={chip}>
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <div className="about-content">
            <h3 className="about-heading">
              Hi, I am <span className="gradient-text">Wasif</span>, a Full Stack developer
            </h3>
            <p className="about-text">
              I build end-to-end web applications using the MERN stack—MongoDB, Express.js, React,
              and Node.js—along with Tailwind CSS and modern JavaScript. I enjoy turning ideas into
              functional, clean applications that work smoothly from database to UI.
            </p>
            <p className="about-text">
              My work focuses on writing maintainable components, designing structured REST APIs, and
              delivering fast, reliable web apps for everyday users.
            </p>

            <div className="about-expertise">
              {EXPERTISE.map((item) => {
                const Icon = item.icon;
                return (
                  <div className="expertise-item fade-in-up" key={item.title}>
                    <div className={`expertise-icon ${item.variant}`}>
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
