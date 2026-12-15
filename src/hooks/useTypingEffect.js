import { useState, useEffect } from 'react';

/**
 * Lightweight typing animation cycling through an array of professional titles.
 * Respects `prefers-reduced-motion` by displaying the first phrase statically.
 */
export function useTypingEffect(words, typingSpeed = 75, deletingSpeed = 42, pauseMs = 1900) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !words.length) {
      setText(words[0] || '');
      return undefined;
    }

    // Initial pause on the first full role before starting the cycle
    if (!started) {
      const initialTimer = setTimeout(() => {
        setStarted(true);
        setIsDeleting(true);
      }, pauseMs);
      return () => clearTimeout(initialTimer);
    }

    const currentWord = words[wordIndex % words.length];
    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      const nextLength = isDeleting ? text.length - 1 : text.length + 1;
      timeout = setTimeout(
        () => setText(currentWord.slice(0, nextLength)),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [words, wordIndex, text, isDeleting, started, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}
