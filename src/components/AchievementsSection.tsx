import React, { useRef } from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  description: string;
  verifiedDetails?: string[];
  credentialUrl?: string;
  credentialLabel?: string;
  tags: string[];
}

export const AchievementsSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const certsContainerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        if (watermarkRef.current) {
          gsap.fromTo(
            watermarkRef.current,
            { y: -30 },
            {
              y: 60,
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

        if (bannerRef.current) {
          gsap.fromTo(
            bannerRef.current,
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: bannerRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        if (certsContainerRef.current) {
          const cards = certsContainerRef.current.querySelectorAll('.cert-card');
          gsap.fromTo(
            cards,
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: certsContainerRef.current,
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

  const pitchPerfect: Achievement = {
    id: 'pitchperfect-2026',
    title: 'Top 10 Finalist ("The Magic 10") — PitchPerfect 2026',
    issuer: 'Wildcat Innovation Labs, Cebu Institute of Technology – University',
    date: 'November 2026',
    category: 'Innovation Competition Finalist',
    description:
      'Selected as one of the Top 10 Finalists ("The Magic 10") out of 28 participating tech innovation and capstone teams in the PitchPerfect 2026 Semi-Final Round, qualifying to present VoxSight at the Grand Finals at LRAC.',
    verifiedDetails: [
      'Pitched VoxSight (Group Code: 2627-sem1-it411-51) demonstrating mobile OMR, 60 FPS sheet music synchronization, and choir vocal training value proposition.',
      'Advanced from the 28-team university semi-finals at Wildcat Innovation Labs into the Top 10 Grand Finals cohort.',
      'Completed executive pitch coaching and presentation refinement with the Wildcat Innovation Labs team.'
    ],
    tags: ['Top 10 Finalist', 'PitchPerfect 2026', 'Magic 10', 'Wildcat Innovation Labs', 'CIT-U', 'VoxSight']
  };

  const certifications: Achievement[] = [
    {
      id: 'aws-cloud-architecting',
      title: 'AWS Academy Graduate — Cloud Architecting',
      issuer: 'Amazon Web Services Training and Certification',
      date: 'December 04, 2026',
      category: 'Cloud Architecture',
      description:
        'Completed AWS Academy Cloud Architecting training covering resilient, high-availability cloud infrastructure design, multi-tier architectures, VPC networking, automated scaling, decoupled messaging, and disaster recovery.',
      verifiedDetails: [
        'Training Badge earned from Amazon Web Services Training and Certification via Credly.',
        'Hands-on architectural labs covering VPCs, Elastic Load Balancing, Auto Scaling, and serverless patterns.'
      ],
      credentialUrl: 'https://www.credly.com/badges/37afbf70-28ad-4bb5-a7fd-9f6aed56e817/public_url',
      credentialLabel: 'Verify Credly Badge',
      tags: ['AWS Cloud', 'Cloud Architecting', 'High Availability', 'VPC & Scaling', 'AWS Academy']
    },
    {
      id: 'aws-genai-foundations',
      title: 'AWS Academy Graduate — Generative AI Foundations',
      issuer: 'Amazon Web Services Training and Certification',
      date: 'November 20, 2026',
      category: 'Artificial Intelligence',
      description:
        'Completed specialized AWS Academy training covering Generative AI principles, foundation models, prompt engineering, generative application workflows, and AWS generative AI ecosystem services.',
      verifiedDetails: [
        'Training Badge earned from Amazon Web Services Training and Certification via Credly.',
        'Foundational principles in LLM deployment, model evaluation, and prompt engineering.'
      ],
      credentialUrl: 'https://www.credly.com/badges/97071f69-cc9e-4008-a435-c1f9a1a6c773/public_url',
      credentialLabel: 'Verify Credly Badge',
      tags: ['Generative AI', 'Foundation Models', 'Prompt Engineering', 'AWS Academy', 'Cloud AI']
    },
    {
      id: 'ibm-cybersecurity',
      title: 'Cybersecurity Fundamentals Digital Credential',
      issuer: 'IBM SkillsBuild',
      date: 'November 23, 2026',
      category: 'Security Assurance',
      description:
        'Earned official digital credential from IBM SkillsBuild validating fundamental mastery in threat landscape analysis, defense-in-depth network security, cryptography, and vulnerability management.',
      verifiedDetails: [
        'Digital Credential issued by IBM SkillsBuild via Credly.',
        'Demonstrated foundational principles of network defense, data integrity, and access controls.'
      ],
      credentialUrl: 'https://www.credly.com/badges/dec4e7fe-6062-43a0-8c53-9866fc1791cd/public_url',
      credentialLabel: 'Verify Credly Badge',
      tags: ['Cybersecurity', 'IBM SkillsBuild', 'Network Defense', 'Cryptography', 'Data Protection']
    },
    {
      id: 'ai-ready-asean',
      title: 'AI Ready ASEAN — Certificate of Completion',
      issuer: 'ASEAN Foundation (Supported by Google.org)',
      date: 'October 31, 2026',
      category: 'Artificial Intelligence',
      description:
        'Completed all 15 chapters of the 12-hour AI Ready ASEAN learning modules on AIClassASEAN.org, covering AI fundamentals, responsible and ethical AI, prompt engineering, and practical AI applications.',
      verifiedDetails: [
        'Official Certificate of Completion issued by ASEAN Foundation (Youth Category).',
        'Completed 15 structured AI learning modules totaling 12 hours of training.'
      ],
      tags: ['AI Ready ASEAN', 'ASEAN Foundation', 'Google.org', 'Responsible AI', 'AI Literacy']
    },
    {
      id: 'aws-cloud-foundations',
      title: 'AWS Academy Graduate — Cloud Foundations',
      issuer: 'Amazon Web Services Training and Certification',
      date: 'October 12, 2026',
      category: 'Cloud Architecture',
      description:
        'Completed AWS Academy Cloud Foundations training covering essential cloud architecture, security & compliance (IAM, VPC), core compute (EC2), scalable storage (S3), relational databases (RDS), and cost optimization.',
      verifiedDetails: [
        'Training Badge earned from Amazon Web Services Training and Certification via Credly.',
        'Hands-on labs across core cloud infrastructure, networking, and access policies.'
      ],
      credentialUrl: 'https://www.credly.com/badges/482654bb-87c1-4f8b-bb13-9564de99f74c',
      credentialLabel: 'Verify Credly Badge',
      tags: ['AWS Cloud', 'Cloud Architecture', 'IAM & VPC', 'EC2 & S3', 'AWS Academy']
    },
    {
      id: 'teknoy-edge-1',
      title: 'Teknoy Edge 1 — Guide to Using AI',
      issuer: 'Cebu Institute of Technology – University (CREATE) · OpenLearning',
      date: 'October 31, 2026',
      category: 'Applied AI',
      description:
        'Achieved 100% course completion in CIT-U CREATE’s Teknoy Edge 1 program on OpenLearning, focusing on practical AI workflows, critical evaluation of AI outputs, and responsible academic and professional AI adoption.',
      verifiedDetails: [
        '100% Course Completion verified on OpenLearning (CIT-U CREATE).',
        'Applied AI productivity and ethical usage frameworks.'
      ],
      tags: ['Teknoy Edge', 'CIT-U CREATE', 'OpenLearning', 'Applied AI']
    },
    {
      id: 'code-org-hour-of-ai',
      title: 'Mix & Move with AI: Hour of AI',
      issuer: 'Code.org',
      date: 'September 2026',
      category: 'Artificial Intelligence',
      description:
        'Earned the Code.org Hour of AI Certificate of Completion for completing interactive machine learning and AI fundamentals modules.',
      verifiedDetails: [
        'Official Certificate of Completion issued by Code.org.',
        'Completed hands-on AI and algorithmic thinking exercises.'
      ],
      tags: ['Hour of AI', 'Code.org', 'AI Fundamentals']
    },
    {
      id: 'great-learning-aws-beginners',
      title: 'AWS For Beginners — Course Completion',
      issuer: 'Great Learning',
      date: 'August 2026',
      category: 'Cloud Fundamentals',
      description:
        'Completed the AWS For Beginners curriculum on Great Learning, covering foundational AWS services, cloud deployment models, and core infrastructure concepts.',
      verifiedDetails: [
        'Completed all 14 video modules, 2 assessments, and 5 course resources.',
        'Verified course completion on Great Learning Olympus.'
      ],
      tags: ['AWS', 'Cloud Fundamentals', 'Great Learning']
    },
    {
      id: 'ibm-ai-fundamentals',
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM SkillsBuild',
      date: 'July 23, 2026',
      category: 'Artificial Intelligence',
      description:
        'Earned official IBM SkillsBuild digital credential covering core AI concepts, machine learning, deep learning, natural language processing, computer vision, and AI ethics.',
      verifiedDetails: [
        'Digital Credential issued by IBM SkillsBuild via Credly.',
        'Validated foundational understanding of AI workflows, neural networks, and responsible AI.'
      ],
      credentialUrl: 'https://www.credly.com/badges/b5e9f0bb-0e9a-4e7b-aa5e-f421477f7538/public_url',
      credentialLabel: 'Verify Credly Badge',
      tags: ['Artificial Intelligence', 'IBM SkillsBuild', 'Machine Learning', 'NLP', 'AI Ethics']
    },
    {
      id: 'citu-java-oop',
      title: 'Java Object-Oriented Programming Certification Exam',
      issuer: 'Cebu Institute of Technology – University & CodeChum',
      date: 'May 03, 2025',
      category: 'Timed Examination',
      description:
        'Passed the formal timed Java certification examination validating core competency in Object-Oriented Programming principles, algorithmic data structures, inheritance hierarchies, and clean exception handling.',
      verifiedDetails: [
        'Demonstrated practical Java OOP design patterns (Strategy, Factory, Polymorphism).',
        'Verified via official CodeChum platform assessment.'
      ],
      tags: ['Java 17', 'OOP Principles', 'Data Structures', 'CodeChum', 'CIT-U']
    },
    {
      id: 'sololearn-html',
      title: 'Introduction to HTML — Course Certificate',
      issuer: 'Sololearn',
      date: 'January 31, 2025',
      category: 'Web Fundamentals',
      description:
        'Earned the Sololearn Course Certificate in Introduction to HTML, validating proficiency in semantic HTML5 structure, forms, accessibility, and modern web document standards.',
      verifiedDetails: [
        'Official Course Certificate (ID: CC-BJHQCJY1) issued by Sololearn.',
        'Completed all interactive coding modules and assessments.'
      ],
      credentialUrl: 'https://www.sololearn.com/certificates/CC-BJHQCJY1',
      credentialLabel: 'Verify Certificate',
      tags: ['HTML5', 'Web Development', 'Sololearn', 'Frontend']
    }
  ];

  return (
    <section
      id="achievements"
      ref={containerRef}
      className="py-20 md:py-28 border-b border-[#23252e] bg-[#0e0f12] relative overflow-hidden"
    >
      {/* Background Watermark Numeral */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="watermark-numeral absolute top-8 right-6 lg:right-20 pointer-events-none select-none font-editorial text-[16vw] leading-none font-bold z-0 will-change-transform"
      >
        07
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="mb-12 pb-4 border-b border-[#1c1e26]">
          <div className="flex items-center gap-2 mb-1.5 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="uppercase tracking-widest text-amber-500/90 font-medium">
              07 · HONORS & CREDENTIALS
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl text-zinc-100 font-normal">
            Achievements & Certifications
          </h2>
          <p className="text-zinc-400 text-sm mt-2 max-w-2xl font-light">
            Verified competition honors, AWS Academy Credly badges, AI Ready ASEAN & IBM SkillsBuild credentials, and timed programming exams.
          </p>
        </div>

        {/* Featured PitchPerfect Competition Banner */}
        <div
          ref={bannerRef}
          className="mb-12 p-6 sm:p-8 rounded-lg bg-[#14151a] border border-amber-600/40 relative overflow-hidden shadow-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#23252e] mb-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-400 font-medium block mb-1 font-mono">
                {pitchPerfect.category}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl text-zinc-100 font-normal">
                {pitchPerfect.title}
              </h3>
            </div>
            <div className="text-xs font-mono text-zinc-400">
              {pitchPerfect.date} · {pitchPerfect.issuer}
            </div>
          </div>

          <p className="text-sm text-zinc-300 font-light leading-relaxed mb-4 max-w-3xl">
            {pitchPerfect.description}
          </p>

          <ul className="space-y-1.5 text-xs text-zinc-400 font-light mb-6">
            {pitchPerfect.verifiedDetails?.map((d, dIdx) => (
              <li key={dIdx} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                <span>{d}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 font-mono text-[11px] pt-3 border-t border-[#23252e]">
            {pitchPerfect.tags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-amber-300/90">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 2x2 Certifications Grid */}
        <div
          ref={certsContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {certifications.map((item) => (
            <div
              key={item.id}
              className="cert-card p-6 rounded-lg bg-[#14151a] border border-[#23252e] hover:border-zinc-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs pb-3 border-b border-[#23252e]">
                  <span className="text-zinc-400 font-mono text-[11px] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="text-zinc-500 font-mono text-[11px]">
                    {item.date}
                  </span>
                </div>

                <h4 className="font-editorial text-xl text-zinc-100 font-normal leading-snug">
                  {item.title}
                </h4>

                <div className="text-xs text-amber-500/80 font-medium font-mono">
                  {item.issuer}
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {item.description}
                </p>

                {item.verifiedDetails && (
                  <ul className="space-y-1 text-xs text-zinc-400 font-light pt-1">
                    {item.verifiedDetails.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2">
                        <span className="text-zinc-500 mt-0.5">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-3 border-t border-[#23252e] space-y-3">
                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <span>{item.credentialLabel || 'Verify Credential'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
