'use client';

import { useState, useEffect } from 'react';
import styles from 'styles/home.module.css';

interface TypingAnimationProps {
  text: string;
  speed?: number;
  className?: string;
}

export default function TypingAnimation({ text, speed = 100, className = '' }: TypingAnimationProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isTyping && !isDeleting) {
      if (currentIndex < text.length) {
        const timeout = setTimeout(() => {
          setDisplayText(prev => prev + text[currentIndex]);
          setCurrentIndex(prev => prev + 1);
        }, speed);

        return () => clearTimeout(timeout);
      } else {
        // Commencer à effacer après un délai
        setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    } else if (isDeleting) {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(prev => prev.slice(0, -1));
        }, speed / 2);

        return () => clearTimeout(timeout);
      } else {
        // Recommencer le cycle
        setIsDeleting(false);
        setCurrentIndex(0);
        setIsTyping(true);
      }
    }
  }, [currentIndex, text, speed, isTyping, isDeleting, displayText]);

  return (
    <div className={`${styles.typingContainer} ${className}`}>
      <span className={styles.typingText}>
        {displayText}
      </span>
      <span className={styles.typingCursor}>|</span>
    </div>
  );
} 