import { defineType, defineField } from 'sanity';

export const galeria = defineType({
  name: 'galeria',
  title: 'Galería',
  type: 'document',
  fields: [
    defineField({ name: 'foto', title: 'Foto', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'titulo', title: 'Título', type: 'localeString' }),
    defineField({
      name: 'categoria',
      title: 'Categoría',
      type: 'string',
      options: { list: ['sala','cocina','platos','eventos','exterior'] },
    }),
    defineField({ name: 'orden', title: 'Orden', type: 'number' }),
  ],
  preview: {
    select: { title: 'titulo.es', subtitle: 'categoria', media: 'foto' },
  },
});
