import { useEffect, useRef } from 'react';

export default function SpaceCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mouseX = 0;
    let mouseY = 0;
    let animationId = 0;

    const STAR_COUNT = 180;
    const METEOR_COUNT = 3;
    const PARTICLE_COUNT = 32;

    let stars = [];
    let meteors = [];
    let particles = [];
    let shooters = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      mouseX = width / 2;
      mouseY = height / 2;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createStar = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.3 + 0.2,
      alpha: Math.random() * 0.65 + 0.15,
      blink: Math.random() * 0.007 + 0.002,
      dir: Math.random() > 0.5 ? 1 : -1,
      hue: Math.random() > 0.85 ? (Math.random() > 0.5 ? 210 : 280) : 220,
    });

    const createShooter = () => {
      const angle = (Math.random() * 30 + 15) * (Math.PI / 180);
      const speed = Math.random() * 10 + 8;
      return {
        x: Math.random() * width,
        y: Math.random() * height * 0.5,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: Math.random() * 110 + 60,
        life: 0,
        maxLife: Math.floor(Math.random() * 28 + 20),
        alpha: 1,
        hue: Math.random() > 0.5 ? 200 : 260,
      };
    };

    const createMeteor = () => ({
      x: -200 + Math.random() * width,
      y: Math.random() * height * 0.3,
      vx: Math.random() * 3.5 + 2.5,
      vy: Math.random() * 1.8 + 0.8,
      len: Math.random() * 180 + 90,
      width: Math.random() * 1.8 + 0.5,
      alpha: Math.random() * 0.45 + 0.18,
      hue: Math.random() > 0.5 ? '79,70,229' : '6,182,212',
    });

    const createParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.5 + 1,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.35 + 0.05,
      hue: ['79,70,229', '6,182,212', '168,85,247'][Math.floor(Math.random() * 3)],
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
    });

    const init = () => {
      resize();
      stars = Array.from({ length: STAR_COUNT }, createStar);
      meteors = Array.from({ length: METEOR_COUNT }, createMeteor);
      particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
      shooters = [];
    };

    const drawNebulae = () => {
      const nebulae = [
        { x: width * 0.15, y: height * 0.25, r: 300, c: 'rgba(79,70,229,0.06)' },
        { x: width * 0.8, y: height * 0.6, r: 250, c: 'rgba(6,182,212,0.05)' },
        { x: width * 0.5, y: height * 0.8, r: 200, c: 'rgba(168,85,247,0.04)' },
      ];

      nebulae.forEach((n) => {
        const gradient = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
        gradient.addColorStop(0, n.c);
        gradient.addColorStop(1, 'transparent');

        ctx.save();
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(n.x, n.y, n.r, n.r * 0.6, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    };

    const drawStars = (parallaxX, parallaxY) => {
      stars.forEach((star) => {
        if (!prefersReducedMotion) {
          star.alpha += star.blink * star.dir;
          if (star.alpha >= 0.85 || star.alpha <= 0.05) star.dir *= -1;
        }

        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = `hsl(${star.hue}, 80%, 80%)`;
        ctx.beginPath();
        ctx.arc(
          star.x + parallaxX * 0.04,
          star.y + parallaxY * 0.04,
          star.r,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      });
    };

    const drawShooters = () => {
      shooters = shooters.filter((shooter) => {
        shooter.life += 1;
        shooter.x += shooter.vx;
        shooter.y += shooter.vy;
        shooter.alpha = 1 - shooter.life / shooter.maxLife;

        const mag = Math.hypot(shooter.vx, shooter.vy);
        const tailX = shooter.x - (shooter.vx / mag) * shooter.len;
        const tailY = shooter.y - (shooter.vy / mag) * shooter.len;
        const gradient = ctx.createLinearGradient(tailX, tailY, shooter.x, shooter.y);
        gradient.addColorStop(0, `hsla(${shooter.hue}, 80%, 70%, 0)`);
        gradient.addColorStop(1, `hsla(${shooter.hue}, 80%, 90%, ${shooter.alpha})`);

        ctx.save();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(shooter.x, shooter.y);
        ctx.stroke();
        ctx.restore();

        return shooter.life < shooter.maxLife;
      });

      if (Math.random() < 0.007 && shooters.length < 4) {
        shooters.push(createShooter());
      }
    };

    const drawMeteors = () => {
      meteors.forEach((meteor) => {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;

        if (meteor.x > width + 300 || meteor.y > height + 100) {
          Object.assign(meteor, createMeteor());
          meteor.x = -200;
          meteor.y = Math.random() * height * 0.3;
        }

        const mag = Math.hypot(meteor.vx, meteor.vy);
        const tx = meteor.x - (meteor.vx / mag) * meteor.len;
        const ty = meteor.y - (meteor.vy / mag) * meteor.len;
        const gradient = ctx.createLinearGradient(tx, ty, meteor.x, meteor.y);
        gradient.addColorStop(0, `rgba(${meteor.hue}, 0)`);
        gradient.addColorStop(0.5, `rgba(${meteor.hue}, ${meteor.alpha * 0.4})`);
        gradient.addColorStop(1, `rgba(${meteor.hue}, ${meteor.alpha})`);

        ctx.save();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = meteor.width;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(meteor.x, meteor.y);
        ctx.stroke();

        ctx.globalAlpha = meteor.alpha * 0.9;
        ctx.fillStyle = `rgba(${meteor.hue}, 1)`;
        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, meteor.width * 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    };

    const drawParticles = () => {
      particles.forEach((particle) => {
        particle.pulse += particle.pulseSpeed;
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -10) particle.x = width + 10;
        if (particle.x > width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = height + 10;
        if (particle.y > height + 10) particle.y = -10;

        const alpha = particle.alpha * (0.7 + 0.3 * Math.sin(particle.pulse));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgba(${particle.hue}, 1)`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    };

    const render = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const parallaxX = (mouseX - width / 2) * 0.015;
      const parallaxY = (mouseY - height / 2) * 0.015;

      drawNebulae();
      drawStars(parallaxX, parallaxY);

      if (!prefersReducedMotion) {
        drawMeteors();
        drawShooters();
        drawParticles();
        animationId = requestAnimationFrame(render);
      }
    };

    const handleResize = () => {
      init();
      if (prefersReducedMotion) render();
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('mousemove', handleMouseMove, { passive: true });

    init();
    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="space-canvas" aria-hidden="true" />
      <div className="noise-overlay" aria-hidden="true" />
    </>
  );
}
