import { defineType, defineField } from 'sanity';

export const plato = defineType({
  name: 'plato',
  title: 'Plato',
  type: 'document',
  groups: [
    { name: 'info', title: 'Información' },
    { name: 'etiquetas', title: 'Etiquetas & Alérgenos' },
    { name: 'media', title: 'Media' },
  ],
  fields: [
    defineField({ name: 'titulo', title: 'Título', type: 'localeString', group: 'info' }),
    defineField({ name: 'descripcion', title: 'Descripción', type: 'localeText', group: 'info' }),
    defineField({
      name: 'categoria',
      title: 'Categoría',
      type: 'reference',
      to: [{ type: 'categoria' }],
      group: 'info',
    }),
    defineField({
      name: 'precio',
      title: 'Precio (€)',
      type: 'number',
      validation: (r) => r.positive(),
      group: 'info',
    }),
    defineField({ name: 'orden', title: 'Orden dentro de categoría', type: 'number', group: 'info' }),
    defineField({ name: 'destacado', title: 'Plato firma', type: 'boolean', group: 'info' }),
    defineField({ name: 'disponible', title: 'Disponible', type: 'boolean', initialValue: true, group: 'info' }),
    defineField({
      name: 'foto',
      title: 'Foto',
      type: 'image',
      options: { hotspot: true },
      group: 'media',
    }),
    defineField({
      name: 'alergenos',
      title: 'Alérgenos',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Gluten', value: 'gluten' },
          { title: 'Crustáceos', value: 'crustaceos' },
          { title: 'Huevo', value: 'huevo' },
          { title: 'Pescado', value: 'pescado' },
          { title: 'Cacahuetes', value: 'cacahuetes' },
          { title: 'Soja', value: 'soja' },
          { title: 'Lácteos', value: 'lacteos' },
          { title: 'Frutos secos', value: 'frutosSecos' },
          { title: 'Apio', value: 'apio' },
          { title: 'Mostaza', value: 'mostaza' },
          { title: 'Sésamo', value: 'sesamo' },
          { title: 'Sulfitos', value: 'sulfitos' },
          { title: 'Moluscos', value: 'moluscos' },
        ],
      },
      group: 'etiquetas',
    }),
    defineField({
      name: 'sinGluten',
      title: 'Sin gluten',
      type: 'boolean',
      initialValue: false,
      group: 'etiquetas',
    }),
    defineField({
      name: 'vegano',
      title: 'Vegano',
      type: 'boolean',
      initialValue: false,
      group: 'etiquetas',
    }),
    defineField({
      name: 'crudo',
      title: 'Crudo / Raw',
      type: 'boolean',
      initialValue: false,
      group: 'etiquetas',
    }),
    defineField({
      name: 'picante',
      title: 'Picante',
      type: 'boolean',
      initialValue: false,
      group: 'etiquetas',
    }),
  ],
  orderings: [
    { title: 'Categoría + Orden', name: 'catOrden', by: [{ field: 'categoria._ref', direction: 'asc' }, { field: 'orden', direction: 'asc' }] },
    { title: 'Precio ↑', name: 'precioAsc', by: [{ field: 'precio', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'titulo.es', subtitle: 'categoria.nombre.es', media: 'foto', precio: 'precio' },
    prepare({ title, subtitle, media, precio }) {
      return { title, subtitle: `${subtitle ?? ''}${precio ? ` · ${precio}€` : ''}`, media };
    },
  },
});
