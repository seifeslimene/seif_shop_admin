import {defineField, defineType} from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'array',
      of: [{type: 'image'}],
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Female', value: 'Female'},
          {title: 'Male', value: 'Male'},
          {title: 'Kids', value: 'Kids'},
        ],
      },
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'string',
      options: {
        list: [
          {title: 'Sweater', value: 'Sweater'},
          {title: 'Dress', value: 'Dress'},
          {title: 'T Shirts', value: 'T Shirts'},
          {title: 'Pants', value: 'Pants'},
          {title: 'Jackets', value: 'Jackets'},
        ],
      },
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 90,
      },
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
    }),
    defineField({
      name: 'details',
      title: 'Details',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'care',
      title: 'Care',
      type: 'array',
      of: [{type: 'block'}],
    }),
  ],
})
