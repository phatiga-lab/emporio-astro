export default {
  name: 'service',
  title: 'Servicio',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nombre',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
      },
    },
    {
      name: 'description',
      title: 'Descripción Corta',
      type: 'text',
    },
    {
      name: 'fullDescription',
      title: 'Descripción Completa',
      type: 'blockContent',
    },
    {
      name: 'icon',
      title: 'Icono (emoji)',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Imagen',
      type: 'image',
    },
    {
      name: 'features',
      title: 'Características',
      type: 'array',
      of: [{type: 'string'}],
    },
    {
      name: 'availability',
      title: 'Disponibilidad',
      type: 'string',
    },
  ],
}
