'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from 'styles/cardCarousel.module.css';

interface Card {
  id: string;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
}

interface CardCarouselProps {
  cards: Card[];
}

export default function CardCarousel({ cards }: CardCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number>(0);
  const touchEndY = useRef<number>(0);

  const nextCard = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setSwipeDirection('left');
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
      setTimeout(() => {
        setIsTransitioning(false);
        setSwipeDirection(null);
      }, 150);
    }, 150);
  };

  const prevCard = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setSwipeDirection('right');
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
      setTimeout(() => {
        setIsTransitioning(false);
        setSwipeDirection(null);
      }, 150);
    }, 150);
  };

  const goToCard = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setSwipeDirection(index > currentIndex ? 'left' : 'right');
    setTimeout(() => {
      setCurrentIndex(index);
      setTimeout(() => {
        setIsTransitioning(false);
        setSwipeDirection(null);
      }, 150);
    }, 150);
  };

  // Gestion du swipe tactile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStartY.current - touchEndY.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        nextCard(); // Swipe vers le haut
      } else {
        prevCard(); // Swipe vers le bas
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown' || event.key === ' ') {
        event.preventDefault();
        nextCard();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        prevCard();
      }
    };

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (event.deltaY > 0) {
        nextCard();
      } else {
        prevCard();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isTransitioning]);

  const currentCard = cards[currentIndex];

  return (
    <div className={styles.carouselContainer}>
      {/* Background animé comme la page principale */}
      <div className={styles.animatedBackground}>
        <div className={styles.starryNight}>
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className={styles.star}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Bouton de navigation en haut */}
      <button 
        className={`${styles.navButton} ${styles.topButton}`}
        onClick={prevCard}
        aria-label="Carte précédente"
        disabled={isTransitioning}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 15l-6-6-6 6"/>
        </svg>
      </button>

      {/* Bouton de navigation en bas */}
      <button 
        className={`${styles.navButton} ${styles.bottomButton}`}
        onClick={nextCard}
        aria-label="Carte suivante"
        disabled={isTransitioning}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>

      {/* Container de navigation (pagination + bouton home) */}
      <div className={styles.navigationContainer}>
        {/* Pagination */}
        <div className={styles.pagination}>
          {cards.map((_, index) => (
            <button
              key={index}
              className={`${styles.paginationDot} ${index === currentIndex ? styles.active : ''}`}
              onClick={() => goToCard(index)}
              aria-label={`Aller à la carte ${index + 1}`}
              disabled={isTransitioning}
            />
          ))}
        </div>

        {/* Bouton Home */}
        <Link href="/" className={styles.homeButton} aria-label="Retour à l'accueil">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9,22 9,12 15,12 15,22"/>
          </svg>
        </Link>
      </div>

      {/* Container de la carte */}
      <div 
        className={styles.cardContainer}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Carte principale */}
        <div 
          ref={cardRef}
          className={`${styles.card} ${isTransitioning ? styles.transitioning : ''} ${swipeDirection ? styles[`swipe${swipeDirection}`] : ''}`}
        >
          <div className={styles.cardImage}>
            <div className={styles.imagePlaceholder}>
              <div className={styles.imageIcon}>📸</div>
              <p>Image du projet</p>
            </div>
          </div>
          
          <div className={styles.cardContent}>
            <h2 className={styles.cardTitle}>{currentCard.title}</h2>
            <p className={styles.cardDescription}>{currentCard.description}</p>
            <a href={currentCard.ctaLink}>
              <button className={styles.cardCTA}>
                {currentCard.ctaText}
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
} 