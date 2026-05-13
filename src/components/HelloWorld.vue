<script>
import TodoHeader from '@/components/TodoHeader.vue'
import TodoInput from '@/components/TodoInput.vue'
import TodoList from '@/components/TodoList.vue'
import TodoFooter from '@/components/TodoFooter.vue'
import { reactive, onBeforeMount } from "vue"

export default {
  components: {
    TodoHeader, TodoInput, TodoList, TodoFooter
  },
  setup() {
    const TODO_PREFIX = 'todo_';
    const todoItems = reactive([]);

    onBeforeMount(() => {
      if (localStorage.length > 0) {
        for (var i = 0; i < localStorage.length; i++) {
          const storageKey = localStorage.key(i)
          if (!storageKey.startsWith(TODO_PREFIX)) continue; // 다른 앱 항목 건너뜀
          const itemJson = localStorage.getItem(storageKey)
          if (itemJson) {
            todoItems.push(JSON.parse(itemJson));
          } //if
        } //for
      } //if
    });

    const addTodo = (todoItemStr) => {
      const todoItemObj = { completed: false, item: todoItemStr };
      localStorage.setItem(TODO_PREFIX + todoItemStr, JSON.stringify(todoItemObj));
      todoItems.push(todoItemObj);
    };//addTodo

    const removeTodo = (todoItemStr, index) => {
      localStorage.removeItem(TODO_PREFIX + todoItemStr);
      todoItems.splice(index, 1);
    };//removeTodo

    const toggleComplete = (todoItem, index) => {
      todoItems[index].completed = !todoItem.completed;
      localStorage.removeItem(TODO_PREFIX + todoItem.item);
      localStorage.setItem(TODO_PREFIX + todoItem.item,
        JSON.stringify(todoItems[index]));
    };
    const clearTodo = () => {
      localStorage.clear()
      todoItems.splice(0)
    }

    return { todoItems, addTodo, removeTodo, toggleComplete, clearTodo };
  }, //setup
}
</script>

<template>
  <div id="app">
    <TodoHeader></TodoHeader>
    <TodoInput @add:todo="addTodo"></TodoInput>
    <TodoList :todo-list="todoItems" @remove:todo="removeTodo" @toggle:todo="toggleComplete"></TodoList>
    <TodoFooter @clear:todo="clearTodo"></TodoFooter>
  </div>
</template>
