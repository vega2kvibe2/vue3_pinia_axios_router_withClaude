<script>
import { onMounted } from 'vue'
import { useTodoStore } from '@/stores/todo'
import TodoHeader from '@/components/TodoHeader.vue'
import TodoInput from '@/components/TodoInput.vue'
import TodoList from '@/components/TodoList.vue'
import TodoFooter from '@/components/TodoFooter.vue'

export default {
  components: {
    TodoHeader, TodoInput, TodoList, TodoFooter
  },
  setup() {
    const store = useTodoStore()
    onMounted(() => store.fetchTodos())
  },
}
</script>

<template>
  <div id="app">
    <TodoHeader></TodoHeader>
    <TodoInput></TodoInput>
    <TodoList></TodoList>
    <TodoFooter></TodoFooter>
  </div>
</template>
