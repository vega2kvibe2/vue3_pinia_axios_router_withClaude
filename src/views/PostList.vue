<template>
  <div class="post-container">
    <h1 class="title">Posts</h1>
    <h3 v-if="store.isListLoading" class="loading-text">Loading...</h3>
    <TransitionGroup v-else name="list" tag="ul">
      <li v-for="post in store.postItems" :key="post.id">
        <router-link :to="{ name: 'post', params: { id: post.id } }">
          <span class="post-id">#{{ post.id }}</span>
          <span class="post-title">{{ post.title }}</span>
        </router-link>
      </li>
    </TransitionGroup>
    <router-view />
  </div>
</template>

<script setup>
import { onBeforeMount } from 'vue'
import { usePostStore } from '@/stores/post'

const store = usePostStore()

onBeforeMount(async () => {
  try {
    await store.fetchPosts()
  } catch (error) {
    console.error(error)
  }
})
</script>

<style scoped>
.post-container {
  max-width: 600px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.title {
  text-align: center;
  font-weight: 700;
  margin-bottom: 1.2rem;
  color: #3a3a3a;
}

.loading-text {
  text-align: center;
  color: #b3adad;
}

ul {
  list-style-type: none;
  padding-left: 0;
  margin-top: 0;
}

li {
  display: flex;
  min-height: 50px;
  line-height: 50px;
  margin: 0.6rem 0.6rem;
  padding: 0 0.9rem;
  background: white;
  border-radius: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

li a {
  display: flex;
  align-items: center;
  width: 100%;
  text-decoration: none;
  color: #3a3a3a;
}

li a:hover .post-title {
  color: #62acde;
}

.post-id {
  min-width: 2.8rem;
  color: #62acde;
  font-weight: 600;
  font-size: 0.85rem;
}

.post-title {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
