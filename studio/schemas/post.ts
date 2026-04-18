import { defineType, defineField } from 'sanity';

export const post = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({ name: 'titulo', title: 'Título', type: 'string' }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'titulo', maxLength: 96 },
    }),
    defineField({ name: 'idioma', title: 'Idioma', type: 'string', options: { list: ['es','en','eu','ja'] } }),
    defineField({ name: 'autor', title: 'Autor', type: 'string' }),
    defineField({ name: 'fecha', title: 'Fecha', type: 'date' }),
    defineField({ name: 'hero', title: 'Imagen principal', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'resumen', title: 'Resumen', type: 'text', rows: 2 }),
    defineField({
      name: 'contenido',
      title: 'Contenido',
      type: 'array',
      of: [
        { type: 'block' },
        { type: 'image', options: { hotspot: true } },
      ],
    }),
  ],
  preview: {
    select: { title: 'titulo', subtitle: 'fecha', media: 'hero' },
  },
});
