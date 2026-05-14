import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:4500/api',
})

export const todoApi = {
  getAll:   ()           => api.get('/todos'),
  create:   (item)       => api.post('/todos', { item, completed: false }),
  remove:   (id)         => api.delete(`/todos/${id}`),
  toggle:   (id, completed) => api.patch(`/todos/${id}`, { completed }),
  clearAll: ()           => api.delete('/todos'),
}
