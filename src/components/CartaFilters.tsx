import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SanityPlato, SanityCategoria, Lang } from '../lib/sanity';
import { localized } from '../lib/sanity';

interface Props {
  platos: SanityPlato[];
  categorias: SanityCategoria[];
  lang: Lang;
  i18n: {
    filters: string;
    all: string;
    sinGluten: string;
    vegano: string;
    crudo: string;
    picante: string;
    noResults: string;
  };
}

type Filter = 'sinGluten' | 'vegano' | 'crudo' | 'picante';

export default function CartaFilters({ platos, categorias, lang, i18n }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeFilters, setActiveFilters] = useState<Set<Filter>>(new Set());

  const toggleFilter = (f: Filter) =>
    setActiveFilters((prev) => {
      const next = new Set(prev);
      next.has(f) ? next.delete(f) : next.add(f);
      return next;
    });

  const filtered = useMemo(() => {
    return platos.filter((p) => {
      const catMatch = activeCategory === 'all' || p.categoria?._id === activeCategory;
      const filterMatch =
        activeFilters.size === 0 ||
        ([...activeFilters] as Filter[]).every((f) => p[f] === true);
      return catMatch && filterMatch;
    });
  }, [platos, activeCategory, activeFilters]);

  const byCategory = useMemo(() => {
    const map = new Map<string, SanityPlato[]>();
    for (const p of filtered) {
      const key = p.categoria?._id ?? 'sin-categoria';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    }
    return map;
  }, [filtered]);

  const filters: { key: Filter; label: string }[] = [
    { key: 'sinGluten', label: i18n.sinGluten },
    { key: 'vegano', label: i18n.vegano },
    { key: 'crudo', label: i18n.crudo },
    { key: 'picante', label: i18n.picante },
  ];

  return (
    <div>
      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label={i18n.filters}>
        <button
          role="tab"
          aria-selected={activeCategory === 'all'}
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 text-sm uppercase tracking-widest border transition-colors ${
            activeCategory === 'all'
              ? 'bg-sumi text-washi border-sumi'
              : 'border-fog/30 text-fog hover:border-sumi hover:text-sumi'
          }`}
        >
          {i18n.all}
        </button>
        {categorias.map((cat) => (
          <button
            key={cat._id}
            role="tab"
            aria-selected={activeCategory === cat._id}
            onClick={() => setActiveCategory(cat._id)}
            className={`px-4 py-2 text-sm uppercase tracking-widest border transition-colors ${
              activeCategory === cat._id
                ? 'bg-sumi text-washi border-sumi'
                : 'border-fog/30 text-fog hover:border-sumi hover:text-sumi'
            }`}
          >
            {localized(cat.nombre, lang)}
          </button>
        ))}
      </div>

      {/* Diet filters */}
      <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label={i18n.filters}>
        {filters.map(({ key, label }) => (
          <button
            key={key}
            aria-pressed={activeFilters.has(key)}
            onClick={() => toggleFilter(key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs uppercase tracking-widest border rounded-full transition-colors ${
              activeFilters.has(key)
                ? 'bg-matcha text-washi border-matcha'
                : 'border-fog/30 text-fog hover:border-matcha hover:text-matcha'
            }`}
          >
            <FilterIcon type={key} />
            {label}
          </button>
        ))}
      </div>

      {/* Dishes grid */}
      {filtered.length === 0 ? (
        <p className="text-fog text-center py-24">{i18n.noResults}</p>
      ) : (
        <div>
          {categorias
            .filter((cat) => byCategory.has(cat._id))
            .map((cat) => (
              <section key={cat._id} className="mb-16" aria-labelledby={`cat-${cat._id}`}>
                <h2
                  id={`cat-${cat._id}`}
                  className="font-display-la text-3xl text-sumi mb-8 pb-3 border-b border-fog/20"
                >
                  {localized(cat.nombre, lang)}
                </h2>
                <ul
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-fog/10"
                  role="list"
                >
                  <AnimatePresence mode="popLayout">
                    {byCategory.get(cat._id)?.map((plato) => (
                      <motion.li
                        key={plato._id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="bg-washi"
                      >
                        <PlatoCard plato={plato} lang={lang} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </section>
            ))}
          {/* Dishes without category */}
          {byCategory.has('sin-categoria') && (
            <section className="mb-16">
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-fog/10" role="list">
                {byCategory.get('sin-categoria')?.map((plato) => (
                  <li key={plato._id} className="bg-washi">
                    <PlatoCard plato={plato} lang={lang} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function PlatoCard({ plato, lang }: { plato: SanityPlato; lang: Lang }) {
  return (
    <article className="p-5 h-full flex flex-col gap-2 group">
      {plato.foto && (
        <div className="aspect-[4/3] overflow-hidden mb-2 bg-sakura/20">
          <img
            src={`https://cdn.sanity.io/images/04zchr18/production/${
              (plato.foto as any).asset._ref
                .replace('image-', '')
                .replace(/-(\w+)$/, '.$1')
            }?w=400&auto=format`}
            alt={localized(plato.titulo, lang)}
            loading="lazy"
            width="400"
            height="300"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display-la text-base text-sumi leading-snug">
          {localized(plato.titulo, lang)}
        </h3>
        {plato.precio != null && (
          <span className="text-sm font-medium text-urushi whitespace-nowrap">
            {plato.precio.toFixed(2)} €
          </span>
        )}
      </div>
      {plato.descripcion && (
        <p className="text-fog text-xs leading-relaxed line-clamp-2">
          {localized(plato.descripcion, lang)}
        </p>
      )}
      {/* Tags */}
      <div className="flex flex-wrap gap-1 mt-auto pt-2">
        {plato.sinGluten && <Tag label="GF" title="Sin gluten" color="matcha" />}
        {plato.vegano && <Tag label="V" title="Vegano" color="matcha" />}
        {plato.crudo && <Tag label="RAW" title="Crudo" color="gold" />}
        {plato.picante && <Tag label="🌶" title="Picante" color="urushi" />}
      </div>
      {/* Allergens */}
      {plato.alergenos && plato.alergenos.length > 0 && (
        <p className="text-fog/60 text-[10px] uppercase tracking-wide">
          {plato.alergenos.join(' · ')}
        </p>
      )}
    </article>
  );
}

function Tag({ label, title, color }: { label: string; title: string; color: string }) {
  const colors: Record<string, string> = {
    matcha: 'bg-matcha/10 text-matcha',
    gold: 'bg-gold/10 text-gold',
    urushi: 'bg-urushi/10 text-urushi',
  };
  return (
    <span
      className={`text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded ${colors[color] ?? ''}`}
      title={title}
      aria-label={title}
    >
      {label}
    </span>
  );
}

function FilterIcon({ type }: { type: Filter }) {
  const icons: Record<Filter, string> = {
    sinGluten: '🌾',
    vegano: '🌿',
    crudo: '🐟',
    picante: '🌶',
  };
  return <span aria-hidden="true">{icons[type]}</span>;
}
