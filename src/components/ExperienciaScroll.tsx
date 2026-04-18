import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Chapter {
  kanji: string;
  label: string;
  title: string;
  body: string;
  align: 'left' | 'right';
}

interface Props {
  chapters: Chapter[];
}

export default function ExperienciaScroll({ chapters }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let gsap: any, ScrollTrigger: any;
    (async () => {
      const g = await import('gsap');
      const st = await import('gsap/ScrollTrigger');
      gsap = g.gsap;
      ScrollTrigger = st.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Parallax on each chapter's kanji
      document.querySelectorAll('.exp-kanji').forEach((el) => {
        gsap.to(el, {
          yPercent: -30,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
        });
      });

      // Horizontal line draw on chapter dividers
      document.querySelectorAll('.exp-line').forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        });
      });
    })();

    return () => { ScrollTrigger?.getAll().forEach((t: any) => t.kill()); };
  }, []);

  return (
    <div ref={containerRef} className="max-w-5xl mx-auto px-6">
      {chapters.map((ch, i) => (
        <Chapter key={i} chapter={ch} index={i} />
      ))}
    </div>
  );
}

function Chapter({ chapter, index }: { chapter: Chapter; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const isRight = chapter.align === 'right';

  return (
    <>
      {index > 0 && (
        <div className="exp-line h-px bg-fog/20 my-24 origin-left" aria-hidden="true" />
      )}
      <motion.article
        ref={ref}
        className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-16 ${isRight ? 'md:[direction:rtl]' : ''}`}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Kanji decorative */}
        <div className={`flex items-center justify-center ${isRight ? 'md:[direction:ltr]' : ''}`}>
          <div className="relative select-none">
            <span
              className="exp-kanji font-display-ja text-[12rem] md:text-[16rem] leading-none text-fog/8 block will-change-transform"
              aria-hidden="true"
            >
              {chapter.kanji}
            </span>
            <span className="absolute inset-0 flex items-center justify-center font-display-ja text-7xl md:text-8xl text-gold/80">
              {chapter.kanji}
            </span>
          </div>
        </div>

        {/* Text */}
        <div className={isRight ? 'md:[direction:ltr]' : ''}>
          <p className="text-xs uppercase tracking-[0.3em] text-urushi mb-3">{chapter.label}</p>
          <h2 className="font-display-la text-4xl md:text-5xl text-sumi mb-6 leading-tight">{chapter.title}</h2>
          <p className="text-fog text-base leading-relaxed">{chapter.body}</p>
        </div>
      </motion.article>
    </>
  );
}
