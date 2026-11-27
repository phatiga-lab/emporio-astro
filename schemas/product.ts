export default {
  name: 'product',
  title: 'Producto',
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
      name: 'category',
      title: 'Categoría',
      type: 'reference',
      to: [{type: 'category'}],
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
      name: 'image',
      title: 'Imagen',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'specifications',
      title: 'Especificaciones',
      type: 'array',
      of: [{type: 'string'}],
    },
    {
      name: 'price',
      title: 'Precio (Referencia)',
      type: 'number',
      description: 'Precio de referencia para consultas',
    },
    {
      name: 'inStock',
      title: 'En Stock',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'featured',
      title: 'Destacado',
      type: 'boolean',
      initialValue: false,
    },
  ],
}
