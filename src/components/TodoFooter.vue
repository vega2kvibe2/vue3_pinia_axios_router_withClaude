<template>
    <div class="clearAllContainer">
        <span class="clearAllBtn" @click="clearTodo">Clear All</span>
    </div>

</template>

<script>
export default {
    emits: ['clear:todo'],
    setup (props, { emit }) {
        const clearTodo = () => {
            emit('clear:todo')
        }        
        return {clearTodo}
    }
}
</script>

<style scoped>
 .clearAllContainer {
  width: 8.5rem;
  height: 50px;
  line-height: 50px;
  background: linear-gradient(to right, #6478FB, #8763FB); /* TodoInput 플러스 버튼과 같은 톤 */
  border-radius: 5px;
  margin: 0 auto;
}
.clearAllBtn {
  color: white;
  display: block;
}
</style>