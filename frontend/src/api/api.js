import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request if present
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Auth
export const register = (data)  => API.post('/auth/register', data)
export const login    = (data)  => API.post('/auth/login', data)

// Websites
export const getAllWebsites       = ()           => API.get('/websites')
export const getWebsiteById       = (id)         => API.get(`/websites/${id}`)
export const getWebsitesByCategory = (cat)       => API.get(`/websites/category/${cat}`)
export const getTrendingWebsites  = ()           => API.get('/websites/trending')
export const searchWebsites       = (q)          => API.get(`/websites/search?q=${encodeURIComponent(q)}`)
export const createWebsite        = (data)       => API.post('/websites', data)
export const deleteWebsite        = (id)         => API.delete(`/websites/${id}`)

// Bookmarks
export const addBookmark          = (data)       => API.post('/bookmarks', data)
export const removeBookmarkByPair = (userId, websiteId) =>
  API.delete(`/bookmarks/remove?userId=${userId}&websiteId=${websiteId}`)
export const getUserBookmarks     = (userId)     => API.get(`/bookmarks/user/${userId}`)
export const checkBookmark        = (userId, websiteId) =>
  API.get(`/bookmarks/check?userId=${userId}&websiteId=${websiteId}`)

// Reviews
export const addReview            = (data)       => API.post('/reviews', data)
export const getReviewsByWebsite  = (websiteId)  => API.get(`/reviews/website/${websiteId}`)

// Recommendations
export const getRecommendations   = (userId)     => API.get(`/recommendations/${userId}`)

// Admin
export const getAdminStats        = ()           => API.get('/admin/stats')
export const adminAddWebsite      = (data)       => API.post('/admin/websites', data)
export const adminDeleteWebsite   = (id)         => API.delete(`/admin/websites/${id}`)
export const adminGetWebsites     = ()           => API.get('/admin/websites')

export default API
