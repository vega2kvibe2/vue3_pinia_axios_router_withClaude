import { ref } from 'vue'
import { defineStore } from 'pinia'
import { todoApi } from '@/api/todo'

export const useTodoStore = defineStore('todo', () => {
  const todoItems = ref([])
  const isLoading = ref(false)

  async function fetchTodos() {
    isLoading.value = true
    try {
      const { data } = await todoApi.getAll()
      todoItems.value = data
    } finally {
      isLoading.value = false
    }
  }

  async function addTodo(item) {
    const { data } = await todoApi.create(item)
    todoItems.value = data
  }

  async function removeTodo(id) {
    const { data } = await todoApi.remove(id)
    todoItems.value = data
  }

  async function toggleComplete(todo) {
    const { data } = await todoApi.toggle(todo.id, !todo.completed)
    todoItems.value = data
  }

  async function clearTodo() {
    const { data } = await todoApi.clearAll()
    todoItems.value = data
  }

  return { todoItems, isLoading, fetchTodos, addTodo, removeTodo, toggleComplete, clearTodo }
})
