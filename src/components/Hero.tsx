import React, { useRef } from 'react';
import { ArrowDown, ArrowUpRight, Code, Cpu, Layers } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const dossierRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return;

      const mm = gsap.matchMedia();

      // Desktop & Tablet Animation Suite
      mm.add('(min-width: 768px)', () => {
        // 1. Initial Entrance Choreography
        const entranceTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // Eyebrow bar reveal
        entranceTl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: -16 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.1 }
        );

        // Staggered headline reveal
        if (headlineRef.current) {
          const headlineLines = headlineRef.current.querySelectorAll('.hero-line');
          entranceTl.fromTo(
            headlineLines,
            { opacity: 0, y: 35, rotateX: 12 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 1.1,
              stagger: 0.12,
            },
            '-=0.5'
          );
        }

        // Bio paragraph and actions reveal
        entranceTl.fromTo(
          [bioRef.current, actionsRef.current],
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.15 },
          '-=0.6'
        );

        // Dossier Card reveal with subtle spring
        entranceTl.fromTo(
          dossierRef.current,
          { opacity: 0, y: 40, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power2.out' },
          '-=0.8'
        );

        // Scroll indicator fade-in
        entranceTl.fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          '-=0.4'
        );

        // 2. Multi-Plane Parallax Scroll Exit
        // When scrolling down, layers travel at differential velocities
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        // Background typographic watermark moves upward faster (depth illusion)
        scrollTl.to(
          watermarkRef.current,
          { y: -130, opacity: 0.02, ease: 'none' },
          0
        );

        // Main text content translates at normal pace with slight subtle scale
        scrollTl.to(
          headlineRef.current,
          { y: -70, opacity: 0.25, ease: 'none' },
          0
        );

        scrollTl.to(
          [bioRef.current, actionsRef.current],
          { y: -45, opacity: 0.35, ease: 'none' },
          0
        );

        // Dossier card translates at slower velocity (floating in foreground)
        scrollTl.to(
          dossierRef.current,
          { y: -25, opacity: 0.45, ease: 'none' },
          0
        );

        // Scroll indicator fades out immediately on initial scroll
        scrollTl.to(
          scrollIndicatorRef.current,
          { opacity: 0, y: -20, ease: 'power1.out' },
          0
        );
      });

      // Mobile Alternative (Clean & Non-jittery)
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          [eyebrowRef.current, headlineRef.current, bioRef.current, actionsRef.current, dossierRef.current],
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative pt-28 pb-16 md:pt-36 md:pb-28 border-b border-[#23252e] bg-[#0e0f12] overflow-hidden"
    >
      {/* Plane 0: Atmospheric Typographic Background Watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="absolute top-12 left-0 right-0 pointer-events-none select-none overflow-hidden opacity-[0.04] text-zinc-100 flex flex-col gap-4 font-mono text-[9vw] leading-none font-bold tracking-tighter whitespace-nowrap will-change-transform z-0"
      >
        <div>JOHN EMMANUEL S. SEVILLA // 2026</div>
        <div className="pl-24">SYSTEMS ARCHITECTURE &bull; ALGORITHMS &bull; MOBILE</div>
      </div>

      {/* Atmospheric Engineering Grid Accents */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.025] bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:28px_28px] z-0"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Editorial Eyebrow / Masthead Tag */}
        <div
          ref={eyebrowRef}
          className="flex items-center justify-between pb-4 mb-8 border-b border-[#1c1e26] text-xs text-zinc-500 tracking-wider font-mono"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-500/80 animate-pulse" />
            <span className="uppercase text-zinc-400">ENGINEERING PORTFOLIO & SYSTEMS RECORD</span>
          </div>
          <span className="hidden sm:inline text-zinc-500">
            VOL. 2026 &bull; CEBU CITY, PH (10°18&apos;N 123°53&apos;E)
          </span>
        </div>

        {/* Main Editorial Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          {/* Main Statement (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <h1
              ref={headlineRef}
              className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-normal tracking-tight text-zinc-100 leading-[1.12]"
              style={{ perspective: 1000 }}
            >
              <span className="hero-line block">
                Engineering reliable backend systems,
              </span>
              <span className="hero-line block text-zinc-300">
                algorithmic canvas frontends,
              </span>
              <span className="hero-line block text-amber-400/95 font-normal">
                and native mobile clients.
              </span>
            </h1>

            <p
              ref={bioRef}
              className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl font-light"
            >
              I am <strong className="font-semibold text-zinc-100">John Emmanuel S. Sevilla</strong>, a fourth-year BS Information Technology senior at the Cebu Institute of Technology – University. I focus on solving concrete engineering challenges—from 8-stage optical music recognition pipelines to Vertical Slice backend architectures and zero-dependency vector handwriting evaluation.
            </p>

            <div ref={actionsRef} className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300 border-b border-amber-400/40 hover:border-amber-300 pb-0.5 transition-colors"
              >
                <span>Examine Featured Systems</span>
                <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <span className="text-zinc-600">·</span>

              <button
                onClick={onOpenContact}
                className="text-sm text-zinc-300 hover:text-zinc-100 border-b border-zinc-700 hover:border-zinc-400 pb-0.5 transition-colors cursor-pointer"
              >
                Inquire for Onsite OJT
              </button>

              <span className="text-zinc-600">·</span>

              <a
                href="https://github.com/ginmurin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                <span>github.com/ginmurin</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
              </a>
            </div>
          </div>

          {/* Editorial Marginalia / Colophon Card (4 cols) */}
          <div
            ref={dossierRef}
            className="lg:col-span-4 p-5 rounded-lg border border-[#23252e] bg-[#14151a] space-y-4 text-xs shadow-xl relative overflow-hidden will-change-transform"
          >
            {/* Top decorative hairline accent */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/80 via-amber-400/40 to-transparent" />

            <div className="flex items-center justify-between pb-2 border-b border-[#23252e]">
              <span className="text-[11px] uppercase tracking-wider text-amber-400/90 font-mono font-semibold">
                APPLICANT DOSSIER · OJT 2026
              </span>
              <span className="text-[10px] font-mono text-zinc-500">ID: JES-CITU</span>
            </div>

            <div className="space-y-3.5 text-zinc-300">
              <div>
                <span className="text-zinc-500 block text-[11px] font-mono uppercase tracking-wider">Academic Standing</span>
                <span className="text-zinc-200 font-medium">BS in Information Technology (4th Year)</span>
                <span className="text-zinc-400 block text-[11px]">Cebu Institute of Technology – University</span>
              </div>

              <div>
                <span className="text-zinc-500 block text-[11px] font-mono uppercase tracking-wider">Availability & Location</span>
                <span className="text-zinc-200 font-medium">Cebu City, Philippines</span>
                <span className="text-zinc-400 block text-[11px]">Immediate placement for onsite schedule</span>
              </div>

              <div>
                <span className="text-zinc-500 block text-[11px] font-mono uppercase tracking-wider">Primary Engineering Stacks</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5 font-mono">
                  <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] flex items-center gap-1">
                    <Cpu className="w-2.5 h-2.5 text-amber-400" />
                    Java 17 / Spring Boot 3
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] flex items-center gap-1">
                    <Code className="w-2.5 h-2.5 text-amber-400" />
                    React 19 / TypeScript
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px] flex items-center gap-1">
                    <Layers className="w-2.5 h-2.5 text-amber-400" />
                    Android Kotlin
                  </span>
                  <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px]">
                    PostgreSQL
                  </span>
                </div>
              </div>

              <div className="pt-2.5 border-t border-[#23252e]">
                <span className="text-zinc-500 block text-[11px] font-mono uppercase tracking-wider">Recent Recognition</span>
                <span className="text-amber-300/90 font-medium block">Top 10 Finalist — PitchPerfect 2026</span>
                <span className="text-zinc-400 text-[11px]">Wildcat Innovation Labs (VoxSight Capstone)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Editorial Scroll Indicator */}
        <div
          ref={scrollIndicatorRef}
          className="pt-6 flex items-center justify-between border-t border-[#1c1e26] text-xs font-mono text-zinc-500"
        >
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500">EXPLORE DOSSIER</span>
            <div className="w-8 h-[1px] bg-zinc-700" />
            <span className="text-zinc-400 text-[11px]">SECTION 01: OVERVIEW & PHILOSOPHY</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 hidden sm:inline">SCROLL TO EXAMINE</span>
            <div className="w-4 h-7 rounded-full border border-zinc-700 p-0.5 flex justify-center">
              <div className="w-1 h-2 rounded-full bg-amber-400 animate-bounce mt-0.5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
