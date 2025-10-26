'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    neonRally?: {
      engine?: {
        init: () => void;
        returnToMenu: () => void;
        animationId?: number;
      };
    };
  }
}

export function useGameEngine() {
  useEffect(() => {
    let mounted = true;

    const boot = async () => {
      if (!mounted) return;
      if (typeof window === 'undefined') return;

      try {
        if (!window.neonRally?.engine) {
          await import('game-core/main');
        } else {
          window.neonRally.engine.returnToMenu();
        }
      } catch (error) {
        console.error('[Neon Rally] Failed to bootstrap engine', error);
      }
    };

    boot();

    return () => {
      mounted = false;
      const animationId = window.neonRally?.engine?.animationId;
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);
}
