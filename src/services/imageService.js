import { api } from './api'

export async function getImages(params = {}) {
  const { data } = await api.get('/images', { params })
  return data
}

export async function getImageById(id) {
  const { data } = await api.get(`/images/${id}`)
  return data
}

export async function incrementView(id) {
  await api.post(`/images/${id}/view`)
}

export async function downloadImage(id) {
  const { data } = await api.get(`/images/${id}/download`, {
    responseType: 'blob',
  })
  return data
}

export async function likeImage(id) {
  await api.post(`/images/${id}/like`)
}

export async function unlikeImage(id) {
  await api.delete(`/images/${id}/like`)
}

export async function uploadImage(formData) {
  const { data } = await api.post('/images', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function updateImage(id, payload) {
  const { data } = await api.patch(`/images/${id}`, payload)
  return data
}

export async function deleteImage(id) {
  await api.delete(`/images/${id}`)
}

export async function togglePublishImage(id, isPublished) {
  const { data } = await api.patch(`/images/${id}`, { isPublished })
  return data
}
