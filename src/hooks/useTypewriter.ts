'use client';

import { useState, useEffect, useCallback } from 'react';

interface UseTypewriterOptions {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

interface UseTypewriterReturn {
  displayText: string;
  isDeleting: boolean;
  currentPhraseIndex: number;
  isPaused: boolean;
}

export function useTypewriter({
  phrases,
  typingSpeed = 50,
  deletingSpeed = 30,
  pauseDuration = 2000,
}: UseTypewriterOptions): UseTypewriterReturn {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentPhrase = phrases[currentPhraseIndex];

  const handleTick = useCallback(() => {
    // Pause state
    if (isPaused) {
      return;
    }

    if (isDeleting) {
      // Deleting
      setDisplayText((prev) => prev.slice(0, -1));
      
      if (displayText.length <= 1) {
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), pauseDuration);
      }
    } else {
      // Typing
      if (displayText.length < currentPhrase.length) {
        setDisplayText(currentPhrase.slice(0, displayText.length + 1));
      } else {
        // Finished typing - pause then start deleting
        setIsPaused(true);
        setTimeout(() => {
          setIsPaused(false);
          setIsDeleting(true);
        }, pauseDuration);
      }
    }
  }, [displayText, isDeleting, isPaused, currentPhrase, phrases.length, pauseDuration]);

  useEffect(() => {
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    
    const timer = setTimeout(handleTick, speed);
    
    return () => clearTimeout(timer);
  }, [handleTick, typingSpeed, deletingSpeed]);

  return {
    displayText,
    isDeleting,
    currentPhraseIndex,
    isPaused,
  };
}
