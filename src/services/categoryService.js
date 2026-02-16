import { api } from './api'

export async function getCategories() {
  const { data } = await api.get('/categories')
  return data
}

export async function getCategoryBySlug(slug) {
  const { data } = await api.get(`/categories/${slug}`)
  return data
}

export async function getImagesByCategory(slug, params = {}) {
  const { data } = await api.get(`/categories/${slug}/images`, {
    params,
  })
  return data
}
