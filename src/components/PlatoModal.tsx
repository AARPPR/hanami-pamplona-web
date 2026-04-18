import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SanityPlato, Lang } from '../lib/sanity';
import { localized } from '../lib/sanity';
import { getDishImage, FALLBACK_IMAGE } from '../lib/categoryImages';

interface Props {
  plato: SanityPlato | null;
  dishIndex: number;
  lang: Lang;
  onClose: () => void;
}

const ALERGENO_ICONS: Record<string, string> = {
  gluten: '🌾', crustaceos: '🦐', huevo: '🥚', pescado: '🐟',
  cacahuetes: '🥜', soja: '🫘', lacteos: '🥛', frutosSecos: '🌰',
  apio: '🌿', mostaza: '🟡', sesamo: '🫙', sulfitos: '🍷', moluscos: '🦪',
};

// Positions around the dish image where ingredients "float" from
const INGREDIENT_POSITIONS = [
  { x: -180, y: -120 }, { x: 180, y: -120 }, { x: -200, y: 0 },
  { x: 200, y: 0 },     { x: -160, y: 120 }, { x: 160, y: 120 },
  { x: 0, y: -160 },    { x: 0, y: 160 },    { x: -140, y: -60 },
  { x: 140, y: -60 },   { x: -140, y: 60 },  { x: 140, y: 60 },
];

const TAG_BADGES = [
  { key: 'sinGluten', label: 'Sin gluten', en: 'Gluten-free', eu: 'Glutenik gabe', ja: 'GF', color: '#3F7652' },
  { key: 'vegano',    label: 'Vegano',     en: 'Vegan',       eu: 'Beganoa',      ja: 'V',  color: '#3F7652' },
  { key: 'crudo',     label: 'Crudo',      en: 'Raw',         eu: 'Gordina',      ja: '生', color: '#B8894A' },
  { key: 'picante',   label: 'Picante',    en: 'Spicy',       eu: 'Pikantea',     ja: '辛', color: '#6A230D' },
] as const;

export default function PlatoModal({ plato, dishIndex, lang, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    if (!plato) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [plato, onClose]);

  const imgSrc = plato?.foto
    ? `https://cdn.sanity.io/images/04zchr18/production/${
        (plato.foto as any).asset._ref.replace('image-', '').replace(/-(\w+)$/, '.$1')
      }?w=800&auto=format`
    : getDishImage(plato?.categoria?.slug?.current, dishIndex);

  const ingredients: string[] = plato?.alergenos ?? [];
  const tags = TAG_BADGES.filter(t => plato?.[t.key as keyof SanityPlato]);

  // Build ingredient "particles" — alergenos + tags combined for animation
  const particles = [
    ...ingredients.map(a => ({ id: a, label: `${ALERGENO_ICONS[a] ?? '·'} ${a}`, type: 'alergeno' as const })),
    ...tags.map(t => ({ id: t.key, label: lang === 'en' ? t.en : lang === 'eu' ? t.eu : lang === 'ja' ? t.ja : t.label, type: 'tag' as const, color: t.color })),
  ];

  return (
    <AnimatePresence>
      {plato && (
        <>
          {/* Backdrop */}
          <motion.div
            ref={overlayRef}
            key="backdrop"
            className="fixed inset-0 z-50 bg-sumi/80 backdrop-blur-sm cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal panel */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-label={localized(plato.titulo, lang)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <motion.div
              className="relative w-full max-w-2xl bg-washi pointer-events-auto overflow-hidden max-h-[90vh] flex flex-col"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center bg-sumi/60 text-washi hover:bg-urushi transition-colors"
                aria-label="Cerrar"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>

              {/* Image + ingredient animation stage */}
              <div className="relative aspect-[16/9] bg-fog/10 overflow-hidden flex-shrink-0">
                <motion.img
                  key={imgSrc}
                  src={imgSrc}
                  alt={localized(plato.titulo, lang)}
                  className="w-full h-full object-cover"
                  width="800"
                  height="450"
                  initial={{ scale: 1.08, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-sumi/70 via-transparent to-transparent" aria-hidden="true" />

                {/* Floating ingredient particles */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
                  {particles.map((p, i) => {
                    const pos = INGREDIENT_POSITIONS[i % INGREDIENT_POSITIONS.length];
                    return (
                      <motion.div
                        key={p.id}
                        className="absolute text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded-full whitespace-nowrap"
                        style={{
                          background: p.type === 'tag' ? p.color : 'rgba(26,22,20,0.75)',
                          color: '#FFF6EB',
                          fontSize: '10px',
                        }}
                        initial={{ x: pos.x, y: pos.y, opacity: 0, scale: 0.4 }}
                        animate={{ x: pos.x * 0.6, y: pos.y * 0.6, opacity: 1, scale: 1 }}
                        exit={{ x: pos.x, y: pos.y, opacity: 0, scale: 0.4 }}
                        transition={{
                          delay: 0.3 + i * 0.06,
                          type: 'spring',
                          stiffness: 200,
                          damping: 20,
                        }}
                      >
                        {p.label}
                      </motion.div>
                    );
                  })}
                </div>

                {/* Price badge */}
                {plato.precio != null && (
                  <motion.div
                    className="absolute bottom-4 left-4 bg-urushi text-washi px-4 py-1.5 font-display-la text-2xl"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.4 }}
                  >
                    {plato.precio.toFixed(2)} €
                  </motion.div>
                )}
              </div>

              {/* Content */}
              <div className="p-8 overflow-y-auto">
                {/* Category */}
                {plato.categoria && (
                  <motion.p
                    className="text-xs uppercase tracking-[0.25em] text-urushi mb-2"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {localized(plato.categoria.nombre, lang)}
                  </motion.p>
                )}

                {/* Title */}
                <motion.h2
                  className="font-display-la text-3xl md:text-4xl text-sumi mb-4 leading-tight"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  {localized(plato.titulo, lang)}
                </motion.h2>

                {/* Description */}
                {plato.descripcion && (
                  <motion.p
                    className="text-fog text-sm leading-relaxed mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    {localized(plato.descripcion, lang)}
                  </motion.p>
                )}

                {/* Tags row */}
                {tags.length > 0 && (
                  <motion.div
                    className="flex flex-wrap gap-2 mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 }}
                  >
                    {tags.map(t => (
                      <span
                        key={t.key}
                        className="text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full text-washi"
                        style={{ backgroundColor: t.color }}
                      >
                        {lang === 'en' ? t.en : lang === 'eu' ? t.eu : lang === 'ja' ? t.ja : t.label}
                      </span>
                    ))}
                  </motion.div>
                )}

                {/* Alergenos */}
                {ingredients.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <p className="text-xs uppercase tracking-widest text-fog mb-3">
                      {lang === 'en' ? 'Allergens' : lang === 'eu' ? 'Alergikoak' : lang === 'ja' ? 'アレルゲン' : 'Alérgenos'}
                    </p>
                    <ul className="flex flex-wrap gap-2" aria-label="Lista de alérgenos">
                      {ingredients.map(a => (
                        <li
                          key={a}
                          className="flex items-center gap-1.5 text-xs text-fog border border-fog/20 px-3 py-1.5 rounded-full"
                        >
                          <span aria-hidden="true">{ALERGENO_ICONS[a] ?? '·'}</span>
                          <span className="capitalize">{a}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
