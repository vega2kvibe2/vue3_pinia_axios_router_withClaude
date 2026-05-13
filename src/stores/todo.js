import { reactive } from 'vue'
import { defineStore } from 'pinia'

const TODO_PREFIX = 'todo_'

export const useTodoStore = defineStore('todo', () => {
  const todoItems = reactive([])

  // 앱 시작 시 localStorage에서 todo_ 항목만 로드
  function loadFromStorage() {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (!key.startsWith(TODO_PREFIX)) continue
      const itemJson = localStorage.getItem(key)
      if (itemJson) todoItems.push(JSON.parse(itemJson))
    }
  }

  function addTodo(todoItemStr) {
    const todoItemObj = { completed: false, item: todoItemStr }
    localStorage.setItem(TODO_PREFIX + todoItemStr, JSON.stringify(todoItemObj))
    todoItems.push(todoItemObj)
  }

  function removeTodo(todoItemStr, index) {
    localStorage.removeItem(TODO_PREFIX + todoItemStr)
    todoItems.splice(index, 1)
  }

  function toggleComplete(todoItem, index) {
    todoItems[index].completed = !todoItem.completed
    localStorage.removeItem(TODO_PREFIX + todoItem.item)
    localStorage.setItem(TODO_PREFIX + todoItem.item, JSON.stringify(todoItems[index]))
  }

  function clearTodo() {
    const keysToRemove = []
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key.startsWith(TODO_PREFIX)) keysToRemove.push(key)
    }
    keysToRemove.forEach(key => localStorage.removeItem(key))
    todoItems.splice(0)
  }

  loadFromStorage()

  return { todoItems, addTodo, removeTodo, toggleComplete, clearTodo }
})
