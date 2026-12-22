import { motion } from 'framer-motion';

const particles = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 47 + 13) % 100}%`,
  top: `${(index * 61 + 8) % 100}%`,
  delay: (index % 7) * 0.4,
  size: index % 4 === 0 ? 5 : 3,
}));

export function ParticleField() {
  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className="particle"
          style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size }}
          animate={{ y: [0, -18, 0], opacity: [0.2, 0.8, 0.2], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 5 + (index % 5), repeat: Infinity, delay: particle.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
