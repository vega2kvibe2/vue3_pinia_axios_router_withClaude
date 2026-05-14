import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

export const todoApi = {
  getAll:   ()           => api.get('/todos'),
  create:   (item)       => api.post('/todos', { item, completed: false }),
  remove:   (id)         => api.delete(`/todos/${id}`),
  toggle:   (id, completed) => api.patch(`/todos/${id}`, { completed }),
  clearAll: ()           => api.delete('/todos'),
}
