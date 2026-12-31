import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import SpaceCanvas from './components/SpaceCanvas';
import SplashScreen from './components/SplashScreen';
import About from './sections/About';
import Contact from './sections/Contact';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Skills from './sections/Skills';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    if (!sections.length) return undefined;

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));

    const revealElements = document.querySelectorAll('.fade-in-up');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const fallbackTimer = setTimeout(() => {
      revealElements.forEach((el) => el.classList.add('visible'));
    }, 1200);

    return () => {
      clearTimeout(fallbackTimer);
      navObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <SplashScreen />
      <SpaceCanvas />
      <Navbar activeSection={activeSection} />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
