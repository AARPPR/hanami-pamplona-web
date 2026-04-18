import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

export const PROJECT_ID = '04zchr18';
export const DATASET = 'production';
export const API_VERSION = '2024-01-01';

export const sanityClient = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: API_VERSION,
  useCdn: true,
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export type Lang = 'es' | 'en' | 'eu' | 'ja';

export interface LocaleString { es?: string; en?: string; eu?: string; ja?: string }
export interface LocaleText { es?: string; en?: string; eu?: string; ja?: string }

export function localized(obj: LocaleString | LocaleText | undefined, lang: Lang): string {
  if (!obj) return '';
  return obj[lang] ?? obj.es ?? '';
}

export interface SanityCategoria {
  _id: string;
  nombre: LocaleString;
  slug: { current: string };
  orden: number;
  foto?: SanityImageSource;
}

export interface SanityPlato {
  _id: string;
  titulo: LocaleString;
  descripcion?: LocaleText;
  categoria?: SanityCategoria;
  precio?: number;
  orden?: number;
  destacado?: boolean;
  disponible?: boolean;
  foto?: SanityImageSource;
  alergenos?: string[];
  sinGluten?: boolean;
  vegano?: boolean;
  crudo?: boolean;
  picante?: boolean;
}

export interface SanityPost {
  _id: string;
  titulo: string;
  slug: { current: string };
  idioma: string;
  autor?: string;
  fecha: string;
  hero?: SanityImageSource;
  resumen?: string;
}

export const PLATOS_QUERY = `*[_type == "plato" && disponible != false] | order(categoria->orden asc, orden asc) {
  _id, titulo, descripcion, precio, orden, destacado,
  foto, alergenos, sinGluten, vegano, crudo, picante,
  categoria->{ _id, nombre, slug, orden }
}`;

export const CATEGORIAS_QUERY = `*[_type == "categoria"] | order(orden asc) {
  _id, nombre, slug, orden, foto
}`;

export const POSTS_QUERY = (lang: Lang) =>
  `*[_type == "post" && idioma == "${lang}"] | order(fecha desc) [0..2] {
    _id, titulo, slug, fecha, hero, resumen
  }`;
