export function buildQueryString(params) {
  const q = {}
  if (params.q) q.q = params.q
  if (params.categoryId) q.category = params.categoryId
  if (params.tag) q.tag = params.tag
  if (params.sort) q.sort = params.sort
  if (params.page) q.page = params.page
  if (params.limit) q.limit = params.limit
  return q
}
