import { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles = 50;
    for (let i = 0; i < particles; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDuration = `${8 + Math.random() * 7}s`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particle.style.opacity = `${0.3 + Math.random() * 0.7}`;
      container.appendChild(particle);
    }

    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-gideon-darker via-gideon-dark to-gideon-darker" />
      <div className="absolute inset-0 grid-bg" />
      <div ref={containerRef} className="absolute inset-0" />
      <div className="scan-line" />
    </div>
  );
};

export default ParticleBackground;
