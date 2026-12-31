import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Download } from 'lucide-react';

const TYPING_TEXT = 'Full Stack Developer';

const STATS = [
  { target: 20, suffix: '+', label: 'Projects Completed' },
  { target: 100, suffix: '%', label: 'Responsive Websites' },
  { target: 1, suffix: '+', label: 'Year Experience' },
];

export default function Hero() {
  const [typed, setTyped] = useState(TYPING_TEXT);
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const statsRef = useRef(null);
  const hasAnimatedStats = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTyped(TYPING_TEXT);
      return undefined;
    }

    let charIndex = TYPING_TEXT.length;
    let isDeleting = true;
    let timeoutId;

    const step = () => {
      if (isDeleting) {
        charIndex -= 1;
        setTyped(TYPING_TEXT.substring(0, charIndex));
        if (charIndex === 0) {
          isDeleting = false;
          timeoutId = setTimeout(step, 600);
          return;
        }
        timeoutId = setTimeout(step, 50);
      } else {
        charIndex += 1;
        setTyped(TYPING_TEXT.substring(0, charIndex));
        if (charIndex === TYPING_TEXT.length) {
          isDeleting = true;
          timeoutId = setTimeout(step, 2500);
          return;
        }
        timeoutId = setTimeout(step, 95);
      }
    };

    timeoutId = setTimeout(step, 2200);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return undefined;

    const animateCounters = () => {
      if (hasAnimatedStats.current) return;
      hasAnimatedStats.current = true;

      const duration = 1600;
      const start = performance.now();

      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 4);

        setCounts(STATS.map((stat) => Math.floor(ease * stat.target)));

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          setCounts(STATS.map((stat) => stat.target));
        }
      };

      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section hero" id="home">
      <div className="hero-inner">
        <h1 className="hero-title reveal-up delay-2">
          <span className="title-name">
            <span className="gradient-text">Wasif Islam</span>
          </span>
          <span className="title-role-wrapper">
            <span id="typing-text">{typed}</span>
            <span className="typing-cursor" aria-hidden="true" />
          </span>
        </h1>

        <p className="hero-sub reveal-up delay-3">
          I build full-stack web applications using MongoDB, Express.js, React, Node.js, and
          Tailwind CSS. Focused on clean interfaces, reliable APIs, and scalable code.
        </p>

        <div className="hero-actions reveal-up delay-4">
          <a href="#contact" className="btn btn-primary">
            <span>Hire Me</span>
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a
            href="assets/Wasif-Islam-CV-2026.pdf"
            className="btn btn-ghost"
            download="Wasif-Islam-CV-2026.pdf"
          >
            <span>Download CV</span>
            <Download size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-stats reveal-up delay-5" ref={statsRef}>
          {STATS.map((stat, index) => (
            <div className="stat-group" key={stat.label}>
              <div className="stat-item">
                <span className="stat-number">{counts[index]}</span>
                <span className="stat-plus">{stat.suffix}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
              {index < STATS.length - 1 && <div className="stat-divider" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
