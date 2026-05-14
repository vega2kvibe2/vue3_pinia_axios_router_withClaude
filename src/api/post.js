import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

export const postApi = {
  getAll:  ()              => api.get('/posts'),
  getOne:  (id)            => api.get(`/posts/${id}`),
  create:  (email, title)  => api.post('/posts', { email, title }),
  remove:  (id)            => api.delete(`/posts/${id}`),
}
