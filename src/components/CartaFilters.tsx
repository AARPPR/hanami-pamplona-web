import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SanityPlato, SanityCategoria, Lang } from '../lib/sanity';
import { localized } from '../lib/sanity';
import { getDishImage, FALLBACK_IMAGE } from '../lib/categoryImages';
import PlatoModal from './PlatoModal';

interface Props {
  platos: SanityPlato[];
  categorias: SanityCategoria[];
  lang: Lang;
  i18n: {
    filters: string; all: string; sinGluten: string;
    vegano: string; crudo: string; picante: string; noResults: string;
  };
}

type Filter = 'sinGluten' | 'vegano' | 'crudo' | 'picante';

const DIET_FILTERS: { key: Filter; icon: string }[] = [
  { key: 'sinGluten', icon: '🌾' },
  { key: 'vegano',    icon: '🌿' },
  { key: 'crudo',     icon: '🐟' },
  { key: 'picante',   icon: '🌶' },
];

export default function CartaFilters({ platos, categorias, lang, i18n }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeFilters, setActiveFilters] = useState<Set<Filter>>(new Set());
  const [selectedPlato, setSelectedPlato] = useState<SanityPlato | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const toggleFilter = useCallback((f: Filter) => {
    setActiveFilters(prev => {
      const next = new Set(prev);
      next.has(f) ? next.delete(f) : next.add(f);
      return next;
    });
  }, []);

  const openPlato = useCallback((plato: SanityPlato, idx: number) => {
    setSelectedPlato(plato);
    setSelectedIndex(idx);
  }, []);

  const closePlato = useCallback(() => setSelectedPlato(null), []);

  const filtered = useMemo(() => {
    return platos.filter(p => {
      const catMatch = activeCategory === 'all' || p.categoria?._id === activeCategory;
      const filterMatch = activeFilters.size === 0 ||
        [...activeFilters].every(f => p[f as keyof SanityPlato] === true);
      return catMatch && filterMatch;
    });
  }, [platos, activeCategory, activeFilters]);

  const byCategory = useMemo(() => {
    const map = new Map<string, { plato: SanityPlato; globalIdx: number }[]>();
    filtered.forEach((p, i) => {
      const key = p.categoria?._id ?? '__none__';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push({ plato: p, globalIdx: i });
    });
    return map;
  }, [filtered]);

  const filterLabel = (key: Filter) =>
    i18n[key as keyof typeof i18n] as string;

  return (
    <>
      {/* ── Filters bar ─────────────────────── */}
      <div className="sticky top-20 z-30 bg-washi/95 backdrop-blur-sm pb-4 mb-10 border-b border-fog/10">
        {/* Category tabs — scrollable on mobile */}
        <div
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-none mb-3"
          role="tablist"
          aria-label={i18n.filters}
        >
          <CategoryTab
            active={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            label={i18n.all}
          />
          {categorias.map(cat => (
            <CategoryTab
              key={cat._id}
              active={activeCategory === cat._id}
              onClick={() => setActiveCategory(cat._id)}
              label={localized(cat.nombre, lang)}
            />
          ))}
        </div>

        {/* Diet filters */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtros dietéticos">
          {DIET_FILTERS.map(({ key, icon }) => (
            <button
              key={key}
              aria-pressed={activeFilters.has(key)}
              onClick={() => toggleFilter(key)}
              className={`flex items-center gap-1.5 px-3 py-1 text-xs uppercase tracking-wider border rounded-full transition-all duration-200 ${
                activeFilters.has(key)
                  ? 'bg-matcha text-washi border-matcha shadow-sm'
                  : 'border-fog/25 text-fog hover:border-matcha hover:text-matcha'
              }`}
            >
              <span aria-hidden="true">{icon}</span>
              {filterLabel(key)}
            </button>
          ))}
        </div>
      </div>

      {/* ── Results count ───────────────────── */}
      <p className="text-xs text-fog uppercase tracking-widest mb-8" aria-live="polite">
        {filtered.length} {lang === 'en' ? 'dishes' : lang === 'eu' ? 'plater' : lang === 'ja' ? '品' : 'platos'}
      </p>

      {/* ── Grid ────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="text-center py-32">
          <p className="font-display-ja text-6xl text-fog/20 mb-6">食</p>
          <p className="text-fog">{i18n.noResults}</p>
        </div>
      ) : (
        <div>
          {categorias
            .filter(cat => byCategory.has(cat._id))
            .map(cat => (
              <section key={cat._id} className="mb-20" aria-labelledby={`cat-${cat._id}`}>
                <h2
                  id={`cat-${cat._id}`}
                  className="font-display-la text-3xl text-sumi mb-8 pb-3 border-b border-fog/15"
                >
                  {localized(cat.nombre, lang)}
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" role="list">
                  <AnimatePresence mode="popLayout">
                    {byCategory.get(cat._id)?.map(({ plato, globalIdx }) => (
                      <motion.li
                        key={plato._id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.25 }}
                      >
                        <PlatoCard
                          plato={plato}
                          index={globalIdx}
                          lang={lang}
                          categorySlug={cat.slug?.current}
                          onClick={() => openPlato(plato, globalIdx)}
                        />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </section>
            ))}

          {/* Uncategorised */}
          {byCategory.has('__none__') && (
            <section className="mb-20">
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" role="list">
                {byCategory.get('__none__')?.map(({ plato, globalIdx }) => (
                  <li key={plato._id}>
                    <PlatoCard
                      plato={plato}
                      index={globalIdx}
                      lang={lang}
                      onClick={() => openPlato(plato, globalIdx)}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* ── Modal ───────────────────────────── */}
      <PlatoModal
        plato={selectedPlato}
        dishIndex={selectedIndex}
        lang={lang}
        onClose={closePlato}
      />
    </>
  );
}

/* ── Sub-components ───────────────────────────────────────── */

function CategoryTab({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`flex-shrink-0 px-4 py-1.5 text-xs uppercase tracking-widest border transition-all duration-200 whitespace-nowrap ${
        active
          ? 'bg-sumi text-washi border-sumi'
          : 'border-fog/25 text-fog hover:border-sumi hover:text-sumi'
      }`}
    >
      {label}
    </button>
  );
}

function PlatoCard({
  plato, index, lang, categorySlug, onClick,
}: {
  plato: SanityPlato; index: number; lang: Lang; categorySlug?: string; onClick: () => void;
}) {
  const imgSrc = plato.foto
    ? `https://cdn.sanity.io/images/04zchr18/production/${
        (plato.foto as any).asset._ref.replace('image-', '').replace(/-(\w+)$/, '.$1')
      }?w=480&h=360&fit=crop&auto=format`
    : getDishImage(categorySlug, index);

  const tags = [
    plato.sinGluten && { label: 'GF', color: 'bg-matcha/15 text-matcha' },
    plato.vegano    && { label: 'V',  color: 'bg-matcha/15 text-matcha' },
    plato.crudo     && { label: 'RAW', color: 'bg-gold/15 text-gold' },
    plato.picante   && { label: '🌶', color: 'bg-urushi/10 text-urushi' },
  ].filter(Boolean) as { label: string; color: string }[];

  return (
    <motion.button
      onClick={onClick}
      className="group w-full text-left bg-white overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-urushi"
      aria-label={`${localized(plato.titulo, lang)} — ${localized(plato.categoria?.nombre, lang)}`}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden relative bg-sakura/20">
        <img
          src={imgSrc}
          alt=""
          aria-hidden="true"
          loading={index < 8 ? 'eager' : 'lazy'}
          width="480"
          height="360"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-sumi/0 group-hover:bg-sumi/20 transition-colors duration-300 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="bg-washi/90 text-sumi text-xs uppercase tracking-widest px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            {lang === 'en' ? 'View dish' : lang === 'eu' ? 'Ikusi platoa' : lang === 'ja' ? '詳細を見る' : 'Ver plato'}
          </motion.div>
        </div>
        {/* Precio badge */}
        {plato.precio != null && (
          <div className="absolute top-3 right-3 bg-sumi/80 text-washi text-xs font-medium px-2 py-1">
            {plato.precio.toFixed(2)} €
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-display-la text-base text-sumi leading-snug group-hover:text-urushi transition-colors mb-1">
          {localized(plato.titulo, lang)}
        </h3>
        {plato.descripcion && (
          <p className="text-fog text-xs leading-relaxed line-clamp-2 mb-3">
            {localized(plato.descripcion, lang)}
          </p>
        )}
        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1" aria-label="Etiquetas">
            {tags.map(t => (
              <span
                key={t.label}
                className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${t.color}`}
              >
                {t.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.button>
  );
}
