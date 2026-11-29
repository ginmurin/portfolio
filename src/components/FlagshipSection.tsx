import React, { useRef, useState } from 'react';
import { Project } from '../types';
import {
  Github,
  ArrowUpRight,
  Play,
  Download,
  ExternalLink,
  Volume2,
  RotateCcw,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FlagshipSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const FlagshipSection: React.FC<FlagshipSectionProps> = ({ projects, onSelectProject }) => {
  const containerRef = useRef<HTMLElement>(null);
  const voxsightCardRef = useRef<HTMLDivElement>(null);
  const voxsight3DFrameRef = useRef<HTMLDivElement>(null);
  const pipelineGridRef = useRef<HTMLDivElement>(null);
  const soramiCardRef = useRef<HTMLDivElement>(null);
  const soramiSvgRef = useRef<SVGSVGElement>(null);
  const soramiSealRef = useRef<HTMLDivElement>(null);
  const washmateCardRef = useRef<HTMLDivElement>(null);
  const jacocoBarRef = useRef<HTMLDivElement>(null);
  const jacocoCounterRef = useRef<HTMLSpanElement>(null);

  // Audio Review Engine interactive demo states (VoxSight)
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [accompanimentVolume, setAccompanimentVolume] = useState<number>(75);

  const voxsight = projects.find((p) => p.id === 'voxsight');
  const sorami = projects.find((p) => p.id === 'sorami');
  const washmate = projects.find((p) => p.id === 'washmate');

  // Trigger stroke draw replay for Sorami
  const [strokeKey, setStrokeKey] = useState(0);

  useGSAP(
    () => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) {
        // Reduced motion: ensure all elements are immediately visible and settled
        if (jacocoBarRef.current) jacocoBarRef.current.style.width = '81.4%';
        if (jacocoCounterRef.current) jacocoCounterRef.current.textContent = '81.4%';
        if (soramiSealRef.current) gsap.set(soramiSealRef.current, { scale: 1, opacity: 1, rotate: 0 });
        if (voxsight3DFrameRef.current) gsap.set(voxsight3DFrameRef.current, { rotateY: 0, rotateX: 0, scale: 1, opacity: 1 });
        if (soramiSvgRef.current) {
          const paths = soramiSvgRef.current.querySelectorAll('path');
          paths.forEach((path) => gsap.set(path, { strokeDashoffset: 0 }));
          const circles = soramiSvgRef.current.querySelectorAll('circle');
          circles.forEach((c) => gsap.set(c, { scale: 1 }));
        }
        return;
      }

      const mm = gsap.matchMedia();

      // =======================================================================
      // 1. VOXSIGHT SCROLL STORYTELLING
      // =======================================================================
      mm.add('(min-width: 768px)', () => {
        // 3D Perspective tilt on mobile score editor frame
        if (voxsight3DFrameRef.current) {
          gsap.fromTo(
            voxsight3DFrameRef.current,
            {
              rotateY: -8,
              rotateX: 6,
              scale: 0.96,
              opacity: 0.9,
              transformPerspective: 1200,
            },
            {
              rotateY: 0,
              rotateX: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: voxsight3DFrameRef.current,
                start: 'top 85%',
                end: 'top 40%',
                scrub: 0.7,
              },
            }
          );
        }

        // Sequential wavefront illumination across 8-Stage OMR schematic
        if (pipelineGridRef.current) {
          const stages = pipelineGridRef.current.querySelectorAll('.pipeline-stage');
          gsap.fromTo(
            stages,
            {
              opacity: 0.4,
              borderColor: '#23252e',
              y: 10,
            },
            {
              opacity: 1,
              borderColor: '#d97706',
              y: 0,
              duration: 0.45,
              stagger: 0.1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: pipelineGridRef.current,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        // =====================================================================
        // 2. SORAMI CALLIGRAPHIC STROKE DRAW & INKAN SEAL
        // =====================================================================
        if (soramiSvgRef.current) {
          const paths = soramiSvgRef.current.querySelectorAll('path');
          const circles = soramiSvgRef.current.querySelectorAll('circle');

          // Initialize stroke lengths
          paths.forEach((path) => {
            const length = path.getTotalLength ? path.getTotalLength() : 150;
            gsap.set(path, {
              strokeDasharray: length,
              strokeDashoffset: length,
              opacity: 1,
            });
          });

          gsap.set(circles, { scale: 0, transformOrigin: 'center' });
          if (soramiSealRef.current) {
            gsap.set(soramiSealRef.current, { scale: 2.0, opacity: 0, rotate: -12 });
          }

          const soramiTl = gsap.timeline({
            scrollTrigger: {
              trigger: soramiCardRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          });

          // Draw each stroke in authentic Japanese calligraphic stroke order
          paths.forEach((path, idx) => {
            soramiTl.to(
              path,
              {
                strokeDashoffset: 0,
                duration: 0.26,
                ease: 'power2.inOut',
              },
              idx * 0.11
            );
          });

          // Reveal anchor coordinates
          soramiTl.to(
            circles,
            {
              scale: 1,
              duration: 0.25,
              stagger: 0.06,
              ease: 'back.out(2)',
            },
            '-=0.15'
          );

          // Traditional Inkan stamp drop with organic bounce
          if (soramiSealRef.current) {
            soramiTl.to(
              soramiSealRef.current,
              {
                scale: 1,
                opacity: 1,
                rotate: 0,
                duration: 0.5,
                ease: 'bounce.out',
              },
              '-=0.1'
            );
          }
        }

        // =====================================================================
        // 3. WASHMATE VSA & JACOCO COVERAGE COUNTER
        // =====================================================================
        if (jacocoBarRef.current && jacocoCounterRef.current) {
          const targetCoverage = { value: 0 };
          const counterEl = jacocoCounterRef.current;

          const washmateTl = gsap.timeline({
            scrollTrigger: {
              trigger: washmateCardRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          });

          washmateTl.fromTo(
            jacocoBarRef.current,
            { width: '0%' },
            {
              width: '81.4%',
              duration: 1.2,
              ease: 'power2.out',
            },
            0
          );

          washmateTl.to(
            targetCoverage,
            {
              value: 81.4,
              duration: 1.2,
              ease: 'power2.out',
              onUpdate: () => {
                if (counterEl) {
                  counterEl.textContent = `${targetCoverage.value.toFixed(1)}%`;
                }
              },
            },
            0
          );
        }
      });

      // Mobile Alternative (lightweight & responsive)
      mm.add('(max-width: 767px)', () => {
        if (jacocoBarRef.current) jacocoBarRef.current.style.width = '81.4%';
        if (jacocoCounterRef.current) jacocoCounterRef.current.textContent = '81.4%';
        if (soramiSealRef.current) gsap.set(soramiSealRef.current, { scale: 1, opacity: 1, rotate: 0 });
        if (voxsight3DFrameRef.current) gsap.set(voxsight3DFrameRef.current, { rotateY: 0, rotateX: 0, scale: 1, opacity: 1 });

        if (soramiSvgRef.current) {
          const paths = soramiSvgRef.current.querySelectorAll('path');
          paths.forEach((path) => {
            gsap.set(path, { strokeDashoffset: 0 });
          });
          const circles = soramiSvgRef.current.querySelectorAll('circle');
          circles.forEach((c) => gsap.set(c, { scale: 1 }));
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [strokeKey] }
  );

  return (
    <section
      id="projects"
      ref={containerRef}
      className="py-20 md:py-28 border-b border-[#23252e] bg-[#0e0f12] relative overflow-hidden"
    >
      {/* Background Watermark Numeral with Dedicated Theme Contrast */}
      <div
        aria-hidden="true"
        className="watermark-numeral absolute top-10 right-4 lg:right-16 pointer-events-none select-none font-editorial text-[16vw] leading-none font-bold z-0"
      >
        03
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="mb-14 pb-4 border-b border-[#1c1e26] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="uppercase tracking-widest text-amber-500/90 font-medium">
                03 · FLAGSHIP SYSTEMS & CASE EXPOSITIONS
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl text-zinc-100 font-normal">
              Featured Engineering Projects
            </h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-2xl font-light">
              Detailed technical expositions of three primary software systems demonstrating native mobile engineering, vector canvas algorithms, and enterprise backend architectures.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-zinc-500">
            <span>SCROLL PROGRESSION</span>
            <div className="w-12 h-[1px] bg-zinc-800" />
            <span className="text-amber-400">3 CORE CHAPTERS</span>
          </div>
        </div>

        <div className="space-y-16 sm:space-y-20">
          {/* ========================================================================= */}
          {/* CASE STUDY 1: VOXSIGHT                                                   */}
          {/* ========================================================================= */}
          {voxsight && (
            <article
              ref={voxsightCardRef}
              className="border-t-2 border-amber-600/70 pt-8 space-y-8 relative"
            >
              {/* Header Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                <div className="lg:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs uppercase tracking-wider text-amber-400 font-medium font-mono">
                      Chapter 01 · Mobile & OMR Computing
                    </span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-xs text-zinc-400 font-mono">
                      Jan 2026 – Present · Senior Capstone (5-Member Team)
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-zinc-100 font-normal tracking-tight">
                    VoxSight — Choral Sight-Reading & Optical Music Recognition
                  </h3>
                  <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed">
                    A native Android application transforming physical choral sheet music into interactive, practice-ready digital scores with real-time vocal feedback and polyphonic audio-visual synchronization.
                  </p>
                </div>

                <div className="lg:col-span-4 lg:text-right space-y-2">
                  <div className="inline-block p-3 rounded border border-amber-500/30 bg-amber-500/5 text-left text-xs space-y-1 font-mono">
                    <span className="text-amber-300 font-medium block">Software Engineer (Core Systems)</span>
                    <span className="text-zinc-400 block text-[11px]">95 of 192 commits · 5 APK Releases</span>
                    <span className="text-zinc-500 block text-[10px]">Pitched in PitchPerfect 2026 Finals</span>
                  </div>
                </div>
              </div>

              {/* Visual Showcase: 3D Perspective Tilt on Mobile Score View */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#14151a] border border-[#23252e] rounded-lg overflow-hidden p-6 sm:p-8 relative">
                <div className="lg:col-span-7 space-y-5">
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-amber-400/90 uppercase tracking-wider">
                      INTERACTIVE WEBVIEW BRIDGE & AUDIO-VISUAL SYNCHRONIZATION
                    </div>
                    <h4 className="font-editorial text-2xl text-zinc-200 font-normal">
                      The Sheet Music Touch Editor & Pitch Synchronizer
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                    Built upon OpenSheetMusicDisplay (OSMD) inside a hardware-accelerated Android WebView with a bidirectional Kotlin–JavaScript bridge. Amateur choir singers can tap notes to modify pitch, drag accidentals vertically, selectively mute or dim SATB voice parts (Soprano, Alto, Tenor, Bass), and watch a 60 FPS visual aura guide their vocal line in real time.
                  </p>

                  {/* Interactive Audio Engine Control Simulation with Explicit Demonstrator Notice */}
                  <div className="p-4 rounded bg-zinc-950 border border-zinc-800 space-y-3 font-mono text-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-zinc-800 text-[11px] text-zinc-400">
                      <span className="flex items-center gap-1.5 text-zinc-300 font-semibold">
                        <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                        Audio Review Engine Demonstrator
                      </span>
                      <span className="text-[10px] text-amber-400/90 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 inline-block self-start sm:self-auto">
                        Simulating MidiPlaybackEngine.kt logic
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {/* Playback speed toggle */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-zinc-400">
                          <span>WAV Playback Rate:</span>
                          <span className="text-amber-400 font-bold">{playbackSpeed}×</span>
                        </div>
                        <div className="flex gap-1.5">
                          {[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map((rate) => (
                            <button
                              key={rate}
                              onClick={() => setPlaybackSpeed(rate)}
                              className={`flex-1 py-1 rounded text-[10px] border transition-colors cursor-pointer ${
                                playbackSpeed === rate
                                  ? 'bg-amber-600/20 border-amber-500 text-amber-300 font-bold'
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              {rate}×
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Accompaniment volume balance */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-zinc-400">
                          <span>Accompaniment Balance:</span>
                          <span className="text-amber-400 font-bold">{accompanimentVolume}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={accompanimentVolume}
                          onChange={(e) => setAccompanimentVolume(Number(e.target.value))}
                          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-zinc-800 rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="text-[10px] text-zinc-500 flex items-center justify-between pt-1">
                      <span className="flex items-center gap-1">
                        <Info className="w-3 h-3 text-zinc-400" />
                        Automated 10-take localized storage pruning
                      </span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        In-App WAV Playback Active
                      </span>
                    </div>

                    <div className="text-[10px] text-zinc-500 italic pt-1 border-t border-zinc-900">
                      * Demonstrator Notice: Interactive web playground modeling the continuous 0–100% accompaniment balancing and variable WAV speed playback implemented natively in Kotlin.
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href="https://voxsight.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-amber-600 hover:bg-amber-500 text-zinc-950 font-medium text-xs transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Web Showcase</span>
                      <ArrowUpRight className="w-3 h-3 text-zinc-950/70" />
                    </a>

                    <a
                      href="https://www.youtube.com/watch?v=31P9AGV1Fak"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs border border-zinc-700 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      <span>Watch Walkthrough</span>
                    </a>

                    <a
                      href="https://github.com/lVIN15/VoxSight/releases"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs border border-zinc-700 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-zinc-400" />
                      <span>APK Releases</span>
                    </a>

                    <a
                      href="https://github.com/lVIN15/VoxSight"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Repository</span>
                      <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                    </a>
                  </div>
                </div>

                {/* 3D Perspective Mobile Showcase Card */}
                <div className="lg:col-span-5 flex justify-center py-2">
                  <div
                    ref={voxsight3DFrameRef}
                    className="relative border border-[#23252e] rounded-lg shadow-2xl overflow-hidden max-w-sm bg-black transition-shadow duration-300 hover:shadow-amber-500/10 will-change-transform"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="relative overflow-hidden group">
                      <img
                        src="/assets/voxsight-header.jpg"
                        alt="VoxSight Mobile Score Interface"
                        className="w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div className="p-3 bg-zinc-950/95 border-t border-zinc-800 text-[11px] text-zinc-400 font-mono flex items-center justify-between">
                      <span>Android (Jetpack Compose + OSMD)</span>
                      <span className="text-amber-400 font-bold">60 FPS AURA</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 8-Stage Architecture Schematic with Wavefront Illumination */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-zinc-500 font-medium font-mono block">
                    8-Stage Optical Music Recognition & Playback Pipeline
                  </span>
                  <span className="text-[10px] font-mono text-zinc-600 hidden sm:inline">
                    Wavefront Execution Flow
                  </span>
                </div>

                <div
                  ref={pipelineGridRef}
                  className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-xs font-mono"
                >
                  {[
                    { step: '01', name: 'CameraX', desc: 'Score capture' },
                    { step: '02', name: 'Downsample', desc: 'inSampleSize OOM guard' },
                    { step: '03', name: 'Audiveris 5.11', desc: 'Docker/Railway OMR' },
                    { step: '04', name: 'Python Cleaner', desc: 'music21 sanitization' },
                    { step: '05', name: 'SATB Sorter', desc: 'Canonical voice split' },
                    { step: '06', name: 'OSMD Engine', desc: 'WebView 2-way bridge' },
                    { step: '07', name: '60 FPS Cursor', desc: 'Stave auto-scroll' },
                    { step: '08', name: 'TarsosDSP', desc: 'YIN pitch tracker' },
                  ].map((s) => (
                    <div
                      key={s.step}
                      className="pipeline-stage p-2.5 rounded bg-[#14151a] border border-[#23252e] space-y-1 transition-all duration-300 hover:border-amber-500/70 hover:bg-[#1a1c23]"
                    >
                      <div className="text-amber-500/80 text-[10px] flex items-center justify-between">
                        <span>STAGE {s.step}</span>
                        <div className="w-1 h-1 rounded-full bg-amber-400/80" />
                      </div>
                      <div className="text-zinc-200 font-semibold text-[11px] leading-tight font-sans">
                        {s.name}
                      </div>
                      <div className="text-zinc-500 text-[10px] leading-tight">{s.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deep Technical Contributions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-zinc-300 font-light pt-2">
                <div className="space-y-3 p-5 rounded border border-[#23252e] bg-[#14151a]/40">
                  <h5 className="font-editorial text-lg text-zinc-100 font-normal">
                    Verifiable Individual Contributions
                  </h5>
                  <ul className="space-y-2 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>
                        <strong>Soundslice-Inspired Touch Deck:</strong> Built vertical pitch drag, accidental manipulation, and undo/redo stacks inside the mobile score editor.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>
                        <strong>OMR Sanitization Engine:</strong> Authored Python scripts using{' '}
                        <code className="text-zinc-200 font-mono text-xs">music21</code> and{' '}
                        <code className="text-zinc-200 font-mono text-xs">partitura</code> to clean orphan measures and normalize clefs from raw Audiveris output.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>
                        <strong>Practice Review & Audio Engine:</strong> Engineered in-app practice review with localized WAV playback (0.5×–2.0×), continuous accompaniment volume balancing (0–100% in MidiPlaybackEngine), calendar date filtering, and automated 10-take storage pruning.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>
                        <strong>OOM Memory Decimation:</strong> Eliminated fatal Android Out-Of-Memory crashes on 3GB RAM devices by enforcing progressive bitmap downsampling prior to network transmission.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3 p-5 rounded border border-[#23252e] bg-[#14151a]/40">
                  <h5 className="font-editorial text-lg text-zinc-100 font-normal">
                    Authorship & Team Context
                  </h5>
                  <p className="text-zinc-400 leading-relaxed">
                    Developed in a 5-member student capstone team. Team members contributed to initial navigation scaffolds, base layout setup, and Supabase auth configuration. As software engineer, John Sevilla engineered all sheet music editing logic, Audiveris OMR cleaning, audio-visual synchronization, and memory stabilization.
                  </p>
                  <div className="pt-2">
                    <span className="text-zinc-500 text-xs block mb-1.5 uppercase tracking-wider font-mono">
                      Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                      {voxsight.techStack.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 text-[11px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* ========================================================================= */}
          {/* EDITORIAL CHAPTER TRANSITION 01 -> 02                                     */}
          {/* ========================================================================= */}
          <div className="chapter-transition-banner py-6 px-5 sm:px-8 rounded-lg border border-[#23252e] bg-[#14151a] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono shadow-sm">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-500 font-semibold">
                CHAPTER TRANSITION // 01 → 02
              </span>
              <span className="text-zinc-300 hidden md:inline">
                From Android Audio & OMR to Browser-Based Vector Mathematics
              </span>
            </div>
            <span className="text-[11px] text-zinc-400 uppercase tracking-widest font-mono">
              EXPOSITION II OF III
            </span>
          </div>

          {/* ========================================================================= */}
          {/* CASE STUDY 2: SORAMI (空見)                                              */}
          {/* ========================================================================= */}
          {sorami && (
            <article
              ref={soramiCardRef}
              className="border-t-2 border-zinc-700 pt-8 space-y-8 relative"
            >
              {/* Header Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                <div className="lg:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs uppercase tracking-wider text-zinc-400 font-medium font-mono">
                      Chapter 02 · Algorithmic Frontend Engineering
                    </span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-xs text-zinc-400 font-mono">2026 · 100% Solo Project</span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-zinc-100 font-normal tracking-tight">
                    Sorami (空見) — Japanese Calligraphy & Vector Stroke Engine
                  </h3>
                  <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed">
                    An offline-first Japanese learning platform featuring a raw HTML5 Canvas calligraphy engine with brush pressure dynamics and geometric vector stroke order recognition.
                  </p>
                </div>

                <div className="lg:col-span-4 lg:text-right space-y-2">
                  <div className="inline-block p-3 rounded border border-zinc-700/80 bg-zinc-900/60 text-left text-xs space-y-1 font-mono">
                    <span className="text-zinc-200 font-medium block">100% Solo Engineering</span>
                    <span className="text-zinc-400 block text-[11px]">All 62 commits by John Sevilla</span>
                    <span className="text-zinc-500 block text-[10px]">Zero Third-Party Cloud Vision APIs</span>
                  </div>
                </div>
              </div>

              {/* Bespoke Calligraphy & Vector Demonstrator Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#14151a] border border-[#23252e] rounded-lg p-6 sm:p-8">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-editorial text-amber-400 border border-amber-500/30 px-3 py-1 rounded bg-amber-500/5">
                      空見
                    </span>
                    <div>
                      <h4 className="font-editorial text-xl text-zinc-200 font-normal">
                        Raw Mathematical Handwriting Recognizer
                      </h4>
                      <span className="text-xs text-zinc-500 font-mono">
                        Hiragana · Katakana · Dakuten · Kanji
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                    Instead of delegating stroke recognition to black-box cloud APIs, Sorami captures raw continuous coordinate vectors (X, Y, timestamp, pressure) directly from mouse and touch events. It computes vector angle differentials, bounding box aspect ratios, and inflection point heuristics to grade user stroke orders in real time.
                  </p>

                  <div className="p-3.5 rounded bg-zinc-950 border border-zinc-800 text-xs space-y-2">
                    <div className="text-zinc-300 font-medium font-sans">
                      176-Question Comprehensive Mock Exam Engine
                    </div>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      Features timed drawing challenges with instant algorithmic feedback, hidden mnemonics in Hard Quiz Mode (90% accuracy threshold), and analog clock/calendar study studios.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href="https://sorami-three.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-amber-600 hover:bg-amber-500 text-zinc-950 font-medium text-xs transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Launch Live Web App</span>
                      <ArrowUpRight className="w-3 h-3 text-zinc-950/70" />
                    </a>

                    {sorami.repoUrl && (
                      <a
                        href={sorami.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs border border-zinc-700 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Inspect Repository</span>
                        <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                      </a>
                    )}
                    <button
                      onClick={() => onSelectProject(sorami)}
                      className="text-xs text-amber-400 hover:text-amber-300 font-medium underline underline-offset-4 cursor-pointer"
                    >
                      View Complete Specifications →
                    </button>
                  </div>
                </div>

                {/* Animated Vector Stroke Geometry Canvas for Kanji 空 */}
                <div className="lg:col-span-6 flex justify-center w-full">
                  <div className="border border-[#23252e] rounded-lg bg-zinc-950 p-6 w-full max-w-md space-y-4 shadow-xl relative">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#23252e] text-[11px] font-mono text-zinc-400 gap-2">
                      <div className="flex items-center gap-2">
                        <span>Vector Stroke Geometry</span>
                        <span className="text-[10px] text-amber-400/90 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                          Algorithm Demonstrator
                        </span>
                      </div>
                      <button
                        onClick={() => setStrokeKey((k) => k + 1)}
                        className="inline-flex items-center gap-1 text-amber-400 hover:text-amber-300 text-[10px] cursor-pointer self-start sm:self-auto"
                        title="Replay stroke sequence"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Replay Stroke Order (1–8)</span>
                      </button>
                    </div>

                    {/* Visual Vector Stroke Diagram for Japanese Kanji 空 */}
                    <div className="relative aspect-video bg-[#0e0f12] rounded border border-[#23252e] p-4 flex flex-col items-center justify-center overflow-hidden">
                      {/* Grid guidelines for calligraphy alignment */}
                      <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none opacity-20">
                        <div className="border-r border-b border-dashed border-zinc-500" />
                        <div className="border-b border-dashed border-zinc-500" />
                        <div className="border-r border-dashed border-zinc-500" />
                        <div />
                      </div>

                      {/* Traditional Red Inkan / Hanko Seal Stamp in the corner */}
                      <div
                        ref={soramiSealRef}
                        className="absolute bottom-3 right-3 w-8 h-8 rounded border-2 border-red-600 bg-red-600/10 flex items-center justify-center text-red-500 font-bold text-xs select-none pointer-events-none"
                        style={{ fontFamily: 'Newsreader, serif' }}
                      >
                        空見
                      </div>

                      {/* SVG Vector Path Representation of Kanji 空 */}
                      <svg
                        key={strokeKey}
                        ref={soramiSvgRef}
                        className="w-36 h-36 text-amber-400"
                        viewBox="0 0 200 200"
                        fill="none"
                        stroke="currentColor"
                      >
                        {/* Stroke 1: Top dot */}
                        <path d="M100 25 L100 45" strokeWidth="6" strokeLinecap="round" />
                        {/* Stroke 2: Left roof dot */}
                        <path d="M60 55 L50 80" strokeWidth="5" strokeLinecap="round" />
                        {/* Stroke 3: Right roof horizontal and hook */}
                        <path
                          d="M62 58 L140 58 L145 78"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Stroke 4: Left interior drop */}
                        <path d="M78 85 L70 115" strokeWidth="5" strokeLinecap="round" />
                        {/* Stroke 5: Right interior bend */}
                        <path
                          d="M80 88 L125 85 L120 115"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Stroke 6: Upper horizontal bar */}
                        <path d="M40 145 L160 142" strokeWidth="6" strokeLinecap="round" />
                        {/* Stroke 7: Center vertical axis */}
                        <path d="M98 120 L98 180" strokeWidth="6" strokeLinecap="round" />
                        {/* Stroke 8: Bottom wide foundation bar */}
                        <path d="M30 180 L170 180" strokeWidth="8" strokeLinecap="round" />

                        {/* Anchor point markers */}
                        <circle cx="100" cy="25" r="3.5" fill="#f59e0b" stroke="#0e0f12" strokeWidth="1" />
                        <circle cx="140" cy="58" r="3.5" fill="#f59e0b" stroke="#0e0f12" strokeWidth="1" />
                        <circle cx="40" cy="145" r="3.5" fill="#f59e0b" stroke="#0e0f12" strokeWidth="1" />
                        <circle cx="170" cy="180" r="3.5" fill="#f59e0b" stroke="#0e0f12" strokeWidth="1" />
                      </svg>

                      <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-mono text-zinc-400">
                        P0 (100, 25) → P1 (100, 45)
                      </div>
                      <div className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-[9px] font-mono text-amber-300">
                        Angle Delta: ±2.4° (Match PASS)
                      </div>
                    </div>

                    {/* Engine Telemetry Strip */}
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-400 pt-1">
                      <div>
                        <span className="text-zinc-600 block text-[9px]">SAMPLING METHOD</span>
                        <span className="text-zinc-300">Resampled Bezier (64 pts)</span>
                      </div>
                      <div>
                        <span className="text-zinc-600 block text-[9px]">EVALUATION SPEED</span>
                        <span className="text-amber-400 font-semibold">&lt; 4ms (Client-Side)</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-zinc-500 italic font-mono pt-1 border-t border-zinc-900">
                      * Demonstrator Notice: Visualizing continuous coordinate capture and real-time stroke angle evaluation computed entirely in-browser.
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Implementation Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-light">
                <div className="p-4 rounded bg-[#14151a] border border-[#23252e] space-y-1.5">
                  <span className="font-semibold text-zinc-200 block text-sm font-sans">
                    Pressure Simulation
                  </span>
                  <p className="text-zinc-400 leading-relaxed">
                    Custom velocity and pressure interpolation imitating traditional Japanese sumi ink brush spreading across virtual washi paper.
                  </p>
                </div>

                <div className="p-4 rounded bg-[#14151a] border border-[#23252e] space-y-1.5">
                  <span className="font-semibold text-zinc-200 block text-sm font-sans">
                    Geometric Vector Matching
                  </span>
                  <p className="text-zinc-400 leading-relaxed">
                    Multi-segment vector direction matching evaluating complex digraphs, dakuten accents, and small tsu without network latency.
                  </p>
                </div>

                <div className="p-4 rounded bg-[#14151a] border border-[#23252e] space-y-1.5">
                  <span className="font-semibold text-zinc-200 block text-sm font-sans">
                    Client-Side Persistence
                  </span>
                  <p className="text-zinc-400 leading-relaxed">
                    Zero-dependency local storage state preservation with offline test recording and progress analytics.
                  </p>
                </div>
              </div>
            </article>
          )}

          {/* ========================================================================= */}
          {/* EDITORIAL CHAPTER TRANSITION 02 -> 03                                     */}
          {/* ========================================================================= */}
          <div className="chapter-transition-banner py-6 px-5 sm:px-8 rounded-lg border border-[#23252e] bg-[#14151a] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono shadow-sm">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-500 font-semibold">
                CHAPTER TRANSITION // 02 → 03
              </span>
              <span className="text-zinc-300 hidden md:inline">
                From Client-Side Canvas Engines to Enterprise Backend Architecture
              </span>
            </div>
            <span className="text-[11px] text-zinc-400 uppercase tracking-widest font-mono">
              EXPOSITION III OF III
            </span>
          </div>

          {/* ========================================================================= */}
          {/* CASE STUDY 3: WASHMATE                                                   */}
          {/* ========================================================================= */}
          {washmate && (
            <article
              ref={washmateCardRef}
              className="border-t-2 border-zinc-700 pt-8 space-y-8 relative"
            >
              {/* Header Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline">
                <div className="lg:col-span-8 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs uppercase tracking-wider text-zinc-400 font-medium font-mono">
                      Chapter 03 · Enterprise Full-Stack Architecture
                    </span>
                    <span className="text-zinc-600">·</span>
                    <span className="text-xs text-zinc-400 font-mono">2026 · 100% Solo Full-Stack</span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-zinc-100 font-normal tracking-tight">
                    WashMate — Laundry Operations & Vertical Slice Architecture
                  </h3>
                  <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed">
                    An end-to-end service ecosystem refactored into cohesive vertical slices, featuring Spring Boot 3, PostgreSQL, Google OAuth 2.0 social login, and PayMongo webhook reconciliation.
                  </p>
                </div>

                <div className="lg:col-span-4 lg:text-right space-y-2">
                  <div className="inline-block p-3 rounded border border-zinc-700/80 bg-zinc-900/60 text-left text-xs space-y-1 font-mono">
                    <span className="text-zinc-200 font-medium block">81%+ Verified Test Coverage</span>
                    <span className="text-zinc-400 block text-[11px]">28 JaCoCo test classes · 49 commits</span>
                    <span className="text-zinc-500 block text-[10px]">Vertical Slice Architecture (VSA)</span>
                  </div>
                </div>
              </div>

              {/* Bespoke Enterprise Architecture Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#14151a] border border-[#23252e] rounded-lg p-6 sm:p-8">
                <div className="lg:col-span-6 space-y-4">
                  <h4 className="font-editorial text-xl text-zinc-200 font-normal">
                    Decoupled Features Over Monolithic Layers
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                    Traditional Spring Boot layered architectures (Controller → Service → Repository) often create tight technical coupling. WashMate refactored all core workflows (Order Creation, Payment Processing, Digital Wallet Top-Up, Machine Scheduling) into cohesive Vertical Slices where each slice encapsulates its own request, validator, handler, and database query.
                  </p>

                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded bg-zinc-950 border border-zinc-800 text-zinc-300">
                      <strong className="text-zinc-100 font-medium block">Polymorphic Payment Ledger:</strong>
                      PayMongo webhook listeners process asynchronous event notifications for cards, GCash, and Maya using HMAC signature validation, updating a single ledger referencing orders, subscriptions, and wallet balances.
                    </div>

                    <div className="p-3 rounded bg-zinc-950 border border-zinc-800 text-zinc-300">
                      <strong className="text-zinc-100 font-medium block">Google OAuth 2.0 & Stateless Security:</strong>
                      Spring Security 6 authorization code flow exchanging authorization grants for custom JJWT tokens with custom JwtDecoder filters and role-based permissions.
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    {washmate.repoUrl && (
                      <a
                        href={washmate.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs border border-zinc-700 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Inspect Repository</span>
                        <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                      </a>
                    )}
                    <button
                      onClick={() => onSelectProject(washmate)}
                      className="text-xs text-amber-400 hover:text-amber-300 font-medium underline underline-offset-4 cursor-pointer"
                    >
                      View Architecture Specifications →
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center w-full">
                  <div className="border border-[#23252e] rounded-lg bg-zinc-950 p-6 w-full max-w-md space-y-4 shadow-xl">
                    <div className="flex items-center justify-between pb-3 border-b border-[#23252e] text-[11px] font-mono text-zinc-400">
                      <span>Vertical Slice Architecture</span>
                      <span className="text-amber-400/90 font-medium">Spring Boot 3 + PostgreSQL</span>
                    </div>

                    {/* VSA & Webhook Schematic with Animated Data Flow Pulse */}
                    <div className="space-y-2.5 text-xs font-mono">
                      <div className="p-2.5 rounded bg-[#0e0f12] border border-[#23252e] flex items-center justify-between relative overflow-hidden">
                        <span className="text-zinc-400 text-[11px]">Client (React/Android)</span>
                        <span className="text-amber-400 text-xs">→</span>
                        <span className="text-amber-300 font-semibold text-[11px]">JwtAuthFilter</span>
                        <span className="text-amber-400 text-xs">→</span>
                        <span className="text-zinc-200 font-semibold text-[11px]">OrderSlice</span>
                      </div>

                      <div className="p-3.5 rounded bg-[#0e0f12] border border-[#23252e] space-y-2">
                        <div className="text-[11px] uppercase tracking-wider text-zinc-400 font-sans font-semibold">
                          Polymorphic Payment Ledger Schema
                        </div>
                        <div className="text-[10px] text-zinc-400 leading-tight space-y-1">
                          <div>
                            <span className="text-zinc-600">PK:</span>{' '}
                            <span className="text-zinc-200">payment_id</span>: UUID
                          </div>
                          <div>
                            <span className="text-zinc-600">TYPE:</span>{' '}
                            <span className="text-amber-400 font-semibold">reference_type</span> (ORDER | SUBSCRIPTION | TOPUP)
                          </div>
                          <div>
                            <span className="text-zinc-600">FK:</span>{' '}
                            <span className="text-zinc-200">reference_id</span>: UUID
                          </div>
                          <div>
                            <span className="text-zinc-600">GATEWAY:</span>{' '}
                            <span className="text-zinc-300">PayMongo HMAC-SHA256 Webhook</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* JaCoCo Test Coverage Status with Animated Progress Bar & Counter */}
                    <div className="p-3.5 rounded bg-amber-500/5 border border-amber-500/20 space-y-2 font-mono text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-300">JaCoCo Branch Coverage:</span>
                        <span
                          ref={jacocoCounterRef}
                          className="text-amber-300 font-bold text-sm"
                        >
                          81.4%
                        </span>
                      </div>

                      {/* Animated Progress Meter Bar */}
                      <div className="w-full h-2 rounded-full bg-zinc-900 border border-zinc-800 overflow-hidden">
                        <div
                          ref={jacocoBarRef}
                          className="h-full bg-gradient-to-r from-amber-600 to-amber-400 rounded-full transition-all duration-300 will-change-transform"
                          style={{ width: '81.4%' }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-0.5">
                        <span>28 Automated Test Classes</span>
                        <span>Zero Flaky Test Failures</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
};
