'use client';

import { useEffect, useState } from 'react';
import styles from 'styles/home.module.css';

interface Particle {
  id: number;
  x: number;
  y: number;
  delay: number;
  size: number;
  color: string;
  speed: number;
  opacity: number;
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      const colors = [
        '#3b82f6', // Bleu principal
        '#60a5fa', // Bleu clair
        '#93c5fd', // Bleu très clair
        '#8b5cf6', // Violet
        '#a855f7', // Violet clair
        '#10b981', // Vert
        '#34d399', // Vert clair
        '#f59e0b', // Orange
        '#fbbf24', // Orange clair
      ];
      
      // Réduire le nombre de particules pour de meilleures performances
      for (let i = 0; i < 80; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 15,
          size: Math.random() * 5 + 3, // Taille entre 3px et 8px
          color: colors[Math.floor(Math.random() * colors.length)],
          speed: Math.random() * 8 + 12, // Vitesse entre 12s et 20s
          opacity: Math.random() * 0.5 + 0.4, // Opacité entre 0.4 et 0.9
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className={styles.particles}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className={styles.particle}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.speed}s`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: particle.color,
            boxShadow: `0 0 ${particle.size * 3}px ${particle.color}`,
            opacity: particle.opacity,
          }}
        />
      ))}
    </div>
  );
} 