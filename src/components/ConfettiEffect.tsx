import { useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiEffectProps {
  isActive: boolean;
  onComplete?: () => void;
}

export const ConfettiEffect: React.FC<ConfettiEffectProps> = ({ 
  isActive, 
  onComplete 
}) => {
  const fireConfetti = useCallback(() => {
    const duration = 2000;
    const end = Date.now() + duration;

    const colors = ['#f4a261', '#2a9d8f', '#e76f51', '#a855f7', '#3b82f6'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
        disableForReducedMotion: true,
        scalar: 1.2,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
        disableForReducedMotion: true,
        scalar: 1.2,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      } else {
        onComplete?.();
      }
    };

    frame();

    // Center burst
    confetti({
      particleCount: 50,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
      disableForReducedMotion: true,
      scalar: 1.5,
    });
  }, [onComplete]);

  useEffect(() => {
    if (isActive) {
      fireConfetti();
    }
  }, [isActive, fireConfetti]);

  // This component doesn't render anything visible
  return null;
};
