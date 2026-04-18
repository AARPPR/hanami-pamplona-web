import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Dish {
  title: string;
  description: string;
  tag: string;
  image?: string;
}

interface Props {
  dishes: Dish[];
  sectionTitle: string;
  sectionSubtitle: string;
}

export default function SignatureDishes({ dishes, sectionTitle, sectionSubtitle }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gsap: typeof import('gsap').gsap;
    let ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    (async () => {
      const gsapModule = await import('gsap');
      const stModule = await import('gsap/ScrollTrigger');
      gsap = gsapModule.gsap;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const totalWidth = track.scrollWidth - section.offsetWidth;

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });
    })();

    return () => {
      ScrollTrigger?.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-washi" aria-labelledby="signature-title">
      <div className="px-6 pt-24 pb-8 text-center">
        <p className="text-fog text-sm uppercase tracking-widest mb-2">{sectionSubtitle}</p>
        <h2 id="signature-title" className="font-display-la text-5xl md:text-6xl text-sumi">
          {sectionTitle}
        </h2>
      </div>
      <div ref={trackRef} className="flex gap-6 px-12 pb-16 will-change-transform">
        {dishes.map((dish, i) => (
          <motion.article
            key={i}
            className="flex-shrink-0 w-72 md:w-96 bg-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="aspect-[4/3] bg-sakura/40 overflow-hidden">
              {dish.image ? (
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="384"
                  height="288"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-fog/30 font-display-ja text-5xl" aria-hidden="true">
                  食
                </div>
              )}
            </div>
            <div className="p-6">
              <span className="text-xs uppercase tracking-widest text-urushi mb-2 block">{dish.tag}</span>
              <h3 className="font-display-la text-xl text-sumi mb-2">{dish.title}</h3>
              <p className="text-fog text-sm leading-relaxed">{dish.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
