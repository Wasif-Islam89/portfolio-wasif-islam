import { useEffect, useRef, useState } from 'react';
import SectionHeading from '../components/SectionHeading';

const LEFT_SKILLS = [
  { name: 'HTML5', percent: 95, barClass: 'fe-bar' },
  { name: 'CSS3', percent: 90, barClass: 'fe-bar' },
  { name: 'JavaScript (ES6+)', percent: 88, barClass: 'js-bar' },
  { name: 'React.js', percent: 85, barClass: 'react-bar' },
  { name: 'Tailwind CSS', percent: 90, barClass: 'tailwind-bar' },
];

const RIGHT_SKILLS = [
  { name: 'Node.js', percent: 82, barClass: 'react-bar' },
  { name: 'Express.js', percent: 80, barClass: 'fe-bar' },
  { name: 'MongoDB', percent: 80, barClass: 'tailwind-bar' },
  { name: 'Responsive Design', percent: 95, barClass: 'fe-bar' },
  { name: 'Git & GitHub', percent: 85, barClass: 'git-bar' },
];

function SkillColumn({ skills, animated }) {
  return (
    <div className="skills-col">
      {skills.map((skill, idx) => (
        <div className="skill-item" key={skill.name}>
          <div className="skill-meta">
            <span className="skill-name">{skill.name}</span>
            <span className="skill-pct">{skill.percent}%</span>
          </div>
          <div
            className="skill-track"
            role="progressbar"
            aria-label={skill.name}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={skill.percent}
          >
            <div
              className={`skill-bar ${skill.barClass}`}
              style={{
                width: animated ? `${skill.percent}%` : '0%',
                transitionDelay: animated ? `${idx * 80}ms` : '0ms',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  const [animated, setAnimated] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          tag="Tech Stack"
          title="My"
          accent="Skills"
          subtitle="Technologies and tools I work with regularly"
        />

        <div className="skills-grid fade-in-up" ref={gridRef}>
          <SkillColumn skills={LEFT_SKILLS} animated={animated} />
          <SkillColumn skills={RIGHT_SKILLS} animated={animated} />
        </div>
      </div>
    </section>
  );
}
