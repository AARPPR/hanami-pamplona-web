import { defineType, defineField } from 'sanity';

export const ajustes = defineType({
  name: 'ajustes',
  title: 'Ajustes del sitio',
  type: 'document',
  fields: [
    defineField({ name: 'telefono', title: 'Teléfono', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'direccion', title: 'Dirección', type: 'string' }),
    defineField({ name: 'instagram', title: 'Instagram URL', type: 'url' }),
    defineField({ name: 'facebook', title: 'Facebook URL', type: 'url' }),
    defineField({ name: 'textosHero', title: 'Textos hero', type: 'localeText' }),
  ],
  preview: { prepare: () => ({ title: 'Ajustes del sitio' }) },
});
