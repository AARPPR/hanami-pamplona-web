import { defineType, defineField } from 'sanity';

export const categoria = defineType({
  name: 'categoria',
  title: 'Categoría',
  type: 'document',
  fields: [
    defineField({ name: 'nombre', title: 'Nombre', type: 'localeString' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'nombre.es' } }),
    defineField({ name: 'orden', title: 'Orden', type: 'number' }),
    defineField({ name: 'foto', title: 'Foto', type: 'image', options: { hotspot: true } }),
  ],
  orderings: [{ title: 'Orden', name: 'ordenAsc', by: [{ field: 'orden', direction: 'asc' }] }],
  preview: {
    select: { title: 'nombre.es', media: 'foto' },
  },
});
