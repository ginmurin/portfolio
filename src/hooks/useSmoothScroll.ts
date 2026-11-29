import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP ScrollTrigger plugin once
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

// Global Lenis reference for external triggers (e.g., anchor jumps, modal locking)
let globalLenis: Lenis | null = null;

export const getLenis = (): Lenis | null => globalLenis;

export const scrollToTarget = (target: string | HTMLElement | number, offset: number = -70) => {
  if (globalLenis) {
    if (typeof target === 'number') {
      globalLenis.scrollTo(target, { duration: 1.2 });
    } else {
      globalLenis.scrollTo(target, { offset, duration: 1.2 });
    }
  } else {
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }
};

export const stopScroll = () => {
  globalLenis?.stop();
};

export const startScroll = () => {
  globalLenis?.start();
};

interface UseSmoothScrollOptions {
  isModalOpen?: boolean;
}

export function useSmoothScroll({ isModalOpen = false }: UseSmoothScrollOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.1 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
      infinite: false,
    });

    lenisRef.current = lenis;
    globalLenis = lenis;

    // Connect Lenis scroll to ScrollTrigger
    const onScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', onScroll);

    // Sync Lenis with GSAP's requestAnimationFrame ticker
    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Intercept in-page hash anchor clicks to use Lenis smooth scrollTo
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a[href^="#"]');
      if (target) {
        const href = target.getAttribute('href');
        if (href && href.length > 1) {
          const targetElement = document.querySelector(href);
          if (targetElement) {
            e.preventDefault();
            lenis.scrollTo(targetElement as HTMLElement, {
              offset: -70,
              duration: 1.2,
            });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Refresh ScrollTrigger once everything is mounted
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(refreshTimer);
      document.removeEventListener('click', handleAnchorClick);
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
      if (globalLenis === lenis) {
        globalLenis = null;
      }
    };
  }, []);

  // Manage modal open/close locking
  useEffect(() => {
    if (isModalOpen) {
      stopScroll();
    } else {
      startScroll();
    }
  }, [isModalOpen]);

  return lenisRef;
}
