import { defineType, defineField } from 'sanity';

const LANGS = ['es', 'en', 'eu', 'ja'] as const;

export const localeString = defineType({
  name: 'localeString',
  title: 'Texto multiidioma',
  type: 'object',
  fields: LANGS.map((lang) =>
    defineField({ name: lang, title: lang.toUpperCase(), type: 'string' })
  ),
});

export const localeText = defineType({
  name: 'localeText',
  title: 'Texto largo multiidioma',
  type: 'object',
  fields: LANGS.map((lang) =>
    defineField({ name: lang, title: lang.toUpperCase(), type: 'text', rows: 3 })
  ),
});
