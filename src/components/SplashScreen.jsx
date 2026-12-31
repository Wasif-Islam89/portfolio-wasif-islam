import { useEffect, useState } from 'react';
import './SplashScreen.css';

const PORTFOLIO_LETTERS = 'PORTFOLIO'.split('');

const SPLASH_STATS = [
  { value: '1K+', label: 'LinkedIn Followers' },
  { value: '10+', label: 'Projects Built' },
];

function AnimatedChars({ text, baseDelayMs, stepMs, className = '' }) {
  return (
    <span className={`splash-char-group ${className}`} aria-label={text}>
      {text.split('').map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="splash-char"
          style={{ '--char-delay': `${baseDelayMs + index * stepMs}ms` }}
          aria-hidden="true"
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

export default function SplashScreen() {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDone(true);
      return undefined;
    }

    const exitTimer = setTimeout(() => setExiting(true), 5000);
    const doneTimer = setTimeout(() => setDone(true), 5700);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`splash-screen ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-label="Portfolio introduction"
    >
      <div className="splash-poster">
        <div className="splash-meta-bar">
          <div className="splash-meta-left">
            <img
              src="assets/Modern Coding Logo _ W __.png"
              alt="Wasif Islam Logo"
              className="splash-logo-img"
            />
          </div>
          <div className="splash-meta-right">
            <span className="splash-meta-dot" aria-hidden="true" />
            <span>OPEN TO INTERNSHIP</span>
          </div>
        </div>

        <div className="splash-word-stage" aria-hidden="true">
          <div className="splash-word">
            {PORTFOLIO_LETTERS.map((char, index) => (
              <span
                key={`${char}-${index}`}
                className="splash-letter"
                data-char={char}
                style={{ '--char-index': index }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        <div className="splash-portrait-wrap">
          <img
            src="assets/wasifislam.png"
            alt="Wasif Islam — Full Stack Developer"
            className="splash-portrait-img"
          />
          <div className="splash-portrait-fade" aria-hidden="true" />
        </div>

        <h2 className="splash-signature" aria-label="Hello, I'm Wasif Islam">
          <span className="splash-sig-hello" aria-hidden="true">Hello, I&apos;m</span>
          <span className="splash-sig-name" aria-hidden="true">Wasif Islam</span>
        </h2>

        <div className="splash-bottom-row">
          <div className="splash-intro-block">
            <p className="splash-role">
              <AnimatedChars text="FULL STACK DEVELOPER" baseDelayMs={1820} stepMs={28} />
            </p>
          </div>

          <div className="splash-stats-col">
            {SPLASH_STATS.map((stat, index) => (
              <div
                className="splash-stat-row"
                key={stat.label}
                style={{ '--stat-delay': `${2150 + index * 180}ms` }}
              >
                <span className="splash-stat-num">{stat.value}</span>
                <span className="splash-stat-text">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
