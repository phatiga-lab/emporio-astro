export default {
  name: 'branch',
  title: 'Sucursal',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nombre',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'address',
      title: 'Dirección',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'city',
      title: 'Ciudad',
      type: 'string',
    },
    {
      name: 'phone',
      title: 'Teléfono',
      type: 'string',
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
    },
    {
      name: 'weekdayHours',
      title: 'Horarios Lunes-Viernes',
      type: 'string',
    },
    {
      name: 'saturdayHours',
      title: 'Horarios Sábado',
      type: 'string',
    },
    {
      name: 'coordinates',
      title: 'Coordenadas GPS',
      type: 'geopoint',
    },
    {
      name: 'featured',
      title: 'Destacada',
      type: 'boolean',
      initialValue: false,
    },
  ],
}
