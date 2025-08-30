'use client';

import { useEffect, useState } from 'react';
import styles from 'styles/home.module.css';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  brightness: number;
}

export default function StarryNight() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars: Star[] = [];
      
      // Étoiles de différentes tailles et luminosités
      for (let i = 0; i < 200; i++) {
        const size = Math.random() * 3 + 1; // Taille entre 1px et 4px
        newStars.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: size,
          delay: Math.random() * 5,
          duration: Math.random() * 3 + 2, // Durée entre 2s et 5s
          brightness: Math.random() * 0.8 + 0.2, // Luminosité entre 0.2 et 1
        });
      }
      setStars(newStars);
    };

    generateStars();
  }, []);

  return (
    <div className={styles.starryNight}>
      {stars.map((star) => (
        <div
          key={star.id}
          className={styles.star}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            opacity: star.brightness,
          }}
        />
      ))}
    </div>
  );
} 