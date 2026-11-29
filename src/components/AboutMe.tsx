import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const AboutMe: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const proseRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        // Depth Parallax for Watermark Numeral
        if (watermarkRef.current) {
          gsap.fromTo(
            watermarkRef.current,
            { y: -30 },
            {
              y: 50,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        }

        // Staggered Content Reveal
        if (proseRef.current && sidebarRef.current) {
          gsap.fromTo(
            [proseRef.current, sidebarRef.current],
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.15,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-20 md:py-28 border-b border-[#23252e] bg-[#0e0f12] relative overflow-hidden"
    >
      {/* Background Watermark Numeral with Differential Parallax */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="watermark-numeral absolute top-8 right-6 lg:right-20 pointer-events-none select-none font-editorial text-[16vw] leading-none font-bold z-0 will-change-transform"
      >
        01
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="mb-12 pb-4 border-b border-[#1c1e26] flex items-baseline justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="uppercase tracking-widest text-amber-500/90 font-medium">
                01 · BACKGROUND & ENGINEERING PHILOSOPHY
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl text-zinc-100 font-normal">
              Solving Concrete Bottlenecks Over Assembling Templates
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Prose (8 cols) */}
          <div
            ref={proseRef}
            className="lg:col-span-8 space-y-6 text-sm sm:text-base text-zinc-300 leading-relaxed font-light"
          >
            <p>
              I am a fourth-year <strong className="font-semibold text-zinc-100">Bachelor of Science in Information Technology (BS IT)</strong> senior at the <strong className="font-semibold text-zinc-100">Cebu Institute of Technology – University (CIT-U)</strong>. My approach to software development is grounded in understanding system internals rather than relying on surface-level abstractions.
            </p>

            <p>
              Across both team deliverables and independent research, I consistently focus on the engineering problems that make or break real-world software. When our 5-member capstone team developed <strong className="font-semibold text-zinc-100">VoxSight</strong>, I served as software engineer focused on core systems: engineering an 8-stage MusicXML cleaning and canonical SATB voice sorter in Python/Audiveris, synchronizing 60 FPS score rendering directly with live microphone pitch tracking, and preventing device-crashing Out-Of-Memory exceptions through progressive bitmap downsampling.
            </p>

            <p>
              In independent software work, I apply the same discipline. For <strong className="font-semibold text-zinc-100">WashMate</strong>, I avoided generic layered architectures in favor of <strong className="font-semibold text-zinc-100">Vertical Slice Architecture (VSA)</strong>, writing automated test suites that verified 81%+ branch coverage across core authentication and payment workflows. For <strong className="font-semibold text-zinc-100">Sorami</strong>, I engineered a raw HTML5 Canvas vector handwriting engine from scratch to evaluate complex Japanese stroke orders without external cloud dependencies.
            </p>

            <p>
              I am seeking an <strong className="font-semibold text-zinc-100">onsite Software Engineering On-the-Job Training (OJT)</strong> position in Cebu. I am prepared to contribute immediately to backend microservices, modern web applications, and mobile codebases, while learning continuously under experienced engineering mentors.
            </p>
          </div>

          {/* Editorial Marginalia (4 cols) */}
          <div
            ref={sidebarRef}
            className="lg:col-span-4 space-y-6 text-xs text-zinc-400"
          >
            <div className="p-5 rounded-lg border border-[#23252e] bg-[#14151a] space-y-4 shadow-lg">
              <div className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium pb-2 border-b border-[#23252e] font-mono">
                Curricular Focus & Languages
              </div>

              <div className="space-y-3">
                <div>
                  <span className="text-zinc-500 block text-[11px] font-mono uppercase tracking-wider">Academic Coursework</span>
                  <span className="text-zinc-300 leading-relaxed block mt-0.5">
                    Software Engineering, Systems Analysis & Design, Database Architecture, Mobile App Development, Information Assurance.
                  </span>
                </div>

                <div className="pt-2 border-t border-[#1f2128]">
                  <span className="text-zinc-500 block text-[11px] mb-1 font-mono uppercase tracking-wider">Spoken & Written Communication</span>
                  <ul className="space-y-1 text-zinc-300">
                    <li><strong className="text-zinc-200">English:</strong> Working Proficiency (Technical Documentation & Specifications)</li>
                    <li><strong className="text-zinc-200">Filipino:</strong> Native / Bilingual</li>
                    <li><strong className="text-zinc-200">Japanese:</strong> Basic Level (Hiragana, Katakana, Basic Kanji)</li>
                  </ul>
                </div>

                <div className="pt-2 border-t border-[#1f2128]">
                  <span className="text-zinc-500 block text-[11px] mb-1 font-mono uppercase tracking-wider">Engineering Values</span>
                  <p className="text-zinc-400 leading-relaxed">
                    Test-driven reliability, clear separation of concerns, truthful team attribution, and defensive resource handling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
