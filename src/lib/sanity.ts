import sanityClient from '@sanity/client'

const client = sanityClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'placeholder',
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})

export async function getProducts() {
  return client.fetch(`*[_type == "product"] | order(_createdAt desc) {
    _id,
    title,
    slug,
    description,
    image,
    category->,
    specifications,
    price,
    inStock,
    featured
  }`)
}

export async function getCategories() {
  return client.fetch(`*[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description,
    icon,
    image
  }`)
}

export async function getServices() {
  return client.fetch(`*[_type == "service"] {
    _id,
    title,
    slug,
    description,
    icon,
    features,
    availability
  }`)
}

export async function getBranches() {
  return client.fetch(`*[_type == "branch"] {
    _id,
    title,
    address,
    city,
    phone,
    email,
    weekdayHours,
    saturdayHours,
    featured
  }`)
}
