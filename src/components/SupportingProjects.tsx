import React, { useRef } from 'react';
import { Project } from '../types';
import { Github, ArrowUpRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SupportingProjectsProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const SupportingProjects: React.FC<SupportingProjectsProps> = ({ projects, onSelectProject }) => {
  const containerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        // Watermark parallax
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

        // Staggered card entrance
        if (cardsContainerRef.current) {
          const cards = cardsContainerRef.current.querySelectorAll('.project-card');
          gsap.fromTo(
            cards,
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: cardsContainerRef.current,
                start: 'top 80%',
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

  const supportingProjects = projects.filter((p) => p.category === 'supporting');

  return (
    <section
      id="supporting"
      ref={containerRef}
      className="py-20 md:py-28 border-b border-[#23252e] bg-[#0e0f12] relative overflow-hidden"
    >
      {/* Background Watermark Numeral */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="watermark-numeral absolute top-8 right-6 lg:right-20 pointer-events-none select-none font-editorial text-[16vw] leading-none font-bold z-0 will-change-transform"
      >
        04
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="mb-12 pb-4 border-b border-[#1c1e26]">
          <div className="flex items-center gap-2 mb-1.5 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="uppercase tracking-widest text-amber-500/90 font-medium">
              04 · SUPPORTING SYSTEMS & TARGETED SOLUTIONS
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl text-zinc-100 font-normal">
            Targeted Architectural Solutions
          </h2>
          <p className="text-zinc-400 text-sm mt-2 max-w-2xl font-light">
            Focused systems exploring low-level operating system security, Generative AI API orchestration, and enterprise reservation workflow modeling.
          </p>
        </div>

        {/* 3-Column Editorial Register */}
        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {supportingProjects.map((project) => (
            <div
              key={project.id}
              className="project-card p-6 rounded-lg bg-[#14151a] border border-[#23252e] hover:border-zinc-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs pb-3 border-b border-[#23252e] font-mono">
                  <span className="text-amber-400/90 font-medium">
                    {project.role}
                  </span>
                  <span className="text-zinc-500 text-[11px]">
                    {project.timeframe}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl text-zinc-100 font-normal mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {project.summary}
                </p>

                <div className="pt-2 text-xs text-zinc-400 space-y-1">
                  <span className="text-zinc-500 text-[11px] block uppercase tracking-wider font-mono">
                    Verifiable Core:
                  </span>
                  <p className="text-zinc-300 leading-relaxed font-light">
                    {project.verifiableContributions[0]}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#23252e] space-y-4">
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code Repository</span>
                      <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-500 font-mono text-[11px]">
                      Offline Utility · Not on GitHub
                    </span>
                  )}

                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs text-amber-400 hover:text-amber-300 font-medium transition-colors ml-auto cursor-pointer"
                  >
                    Specifications →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
