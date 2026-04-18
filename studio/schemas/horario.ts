import { defineType, defineField } from 'sanity';

const DIAS = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];

export const horario = defineType({
  name: 'horario',
  title: 'Horario',
  type: 'document',
  fields: [
    defineField({
      name: 'diaSemana',
      title: 'Día de la semana',
      type: 'string',
      options: { list: DIAS },
    }),
    defineField({ name: 'abierto', title: 'Abierto', type: 'boolean', initialValue: true }),
    defineField({ name: 'aperturaComida', title: 'Apertura comida', type: 'string', placeholder: '13:30' }),
    defineField({ name: 'cierreComida', title: 'Cierre comida', type: 'string', placeholder: '15:30' }),
    defineField({ name: 'aperturaCena', title: 'Apertura cena', type: 'string', placeholder: '20:30' }),
    defineField({ name: 'cierreCena', title: 'Cierre cena', type: 'string', placeholder: '23:00' }),
  ],
  preview: {
    select: { title: 'diaSemana', abierto: 'abierto' },
    prepare({ title, abierto }) {
      return { title, subtitle: abierto ? 'Abierto' : 'Cerrado' };
    },
  },
});
