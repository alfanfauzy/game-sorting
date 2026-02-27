import { useCallback, useRef, useEffect } from 'react';
import * as Tone from 'tone';

export function useAudio() {
  const synthRef = useRef<Tone.PolySynth | null>(null);
  const isInitializedRef = useRef(false);

  // Initialize audio context on first user interaction
  const initAudio = useCallback(async () => {
    if (isInitializedRef.current) return;
    
    try {
      await Tone.start();
      
      // Create a polyphonic synth for chords
      synthRef.current = new Tone.PolySynth(Tone.Synth, {
        oscillator: {
          type: 'triangle',
        },
        envelope: {
          attack: 0.02,
          decay: 0.1,
          sustain: 0.3,
          release: 1,
        },
      }).toDestination();
      
      // Add a subtle reverb
      const reverb = new Tone.Reverb({
        decay: 1.5,
        wet: 0.2,
      }).toDestination();
      
      synthRef.current.connect(reverb);
      
      // Lower volume for kid-friendly levels
      synthRef.current.volume.value = -8;
      
      isInitializedRef.current = true;
    } catch (error) {
      console.warn('Audio initialization failed:', error);
    }
  }, []);

  // Play pickup sound
  const playPickup = useCallback(() => {
    if (!synthRef.current || !isInitializedRef.current) return;
    
    try {
      synthRef.current.triggerAttackRelease('C5', '32n');
    } catch {
      // Silent fail
    }
  }, []);

  // Play drop sound
  const playDrop = useCallback(() => {
    if (!synthRef.current || !isInitializedRef.current) return;
    
    try {
      synthRef.current.triggerAttackRelease('G4', '32n');
    } catch {
      // Silent fail
    }
  }, []);

  // Play correct sound (happy C-E-G chord)
  const playCorrect = useCallback(() => {
    if (!synthRef.current || !isInitializedRef.current) return;
    
    try {
      const now = Tone.now();
      synthRef.current.triggerAttackRelease(['C5', 'E5', 'G5'], '8n', now);
      synthRef.current.triggerAttackRelease(['C6'], '8n', now + 0.1);
    } catch {
      // Silent fail
    }
  }, []);

  // Play wrong sound (low buzz)
  const playWrong = useCallback(() => {
    if (!synthRef.current || !isInitializedRef.current) return;
    
    try {
      const now = Tone.now();
      synthRef.current.triggerAttackRelease(['C3', 'F#3'], '8n', now);
    } catch {
      // Silent fail
    }
  }, []);

  // Play win sound (victory arpeggio)
  const playWin = useCallback(() => {
    if (!synthRef.current || !isInitializedRef.current) return;
    
    try {
      const now = Tone.now();
      synthRef.current.triggerAttackRelease('C5', '16n', now);
      synthRef.current.triggerAttackRelease('E5', '16n', now + 0.1);
      synthRef.current.triggerAttackRelease('G5', '16n', now + 0.2);
      synthRef.current.triggerAttackRelease('C6', '4n', now + 0.3);
    } catch {
      // Silent fail
    }
  }, []);

  // Play level start sound
  const playLevelStart = useCallback(() => {
    if (!synthRef.current || !isInitializedRef.current) return;
    
    try {
      const now = Tone.now();
      synthRef.current.triggerAttackRelease('G4', '16n', now);
      synthRef.current.triggerAttackRelease('C5', '8n', now + 0.1);
    } catch {
      // Silent fail
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.dispose();
        synthRef.current = null;
      }
      isInitializedRef.current = false;
    };
  }, []);

  return {
    initAudio,
    playPickup,
    playDrop,
    playCorrect,
    playWrong,
    playWin,
    playLevelStart,
    isInitialized: isInitializedRef.current,
  };
}
