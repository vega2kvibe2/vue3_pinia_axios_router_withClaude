<template>
  <div v-if="store.isDetailLoading" class="loading-text">Loading...</div>
  <div v-else-if="store.currentPost" class="detail-card">
    <h4 class="detail-title">View Post</h4>
    <div class="detail-row">
      <span class="detail-label">ID</span>
      <span>{{ store.currentPost.id }}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Email</span>
      <span>{{ store.currentPost.email }}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Title</span>
      <span>{{ store.currentPost.title }}</span>
    </div>
    <div class="detail-actions">
      <button class="delete-btn" @click="handleRemove">
        <i class="fas fa-trash-alt"></i> Delete
      </button>
    </div>
  </div>
</template>

<script setup>
import { onBeforeMount, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePostStore } from '@/stores/post'

const router = useRouter()
const route = useRoute()
const store = usePostStore()

onBeforeMount(() => fetchData())
watch(() => route.params.id, fetchData)

function fetchData() {
  if (route.params.id) {
    store.fetchPost(+route.params.id)
  }
}

async function handleRemove() {
  await store.removePost(store.currentPost.id)
  store.currentPost = null
  router.push('/posts')
}
</script>

<style scoped>
.detail-card {
  max-width: 500px;
  margin: 1.5rem auto 0;
  padding: 1.2rem 1.5rem;
  background: white;
  border-radius: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.detail-title {
  text-align: center;
  font-weight: 700;
  color: #3a3a3a;
  margin-bottom: 1rem;
}

.detail-row {
  display: flex;
  align-items: flex-start;
  min-height: 40px;
  padding: 0.4rem 0;
  border-bottom: 1px solid #f0f0f0;
  gap: 1rem;
}

.detail-row:last-of-type {
  border-bottom: none;
}

.detail-label {
  min-width: 4rem;
  font-weight: 600;
  color: #62acde;
}

.detail-actions {
  display: flex;
  justify-content: center;
  margin-top: 1.2rem;
}

.delete-btn {
  background: #de4343;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 0.5rem 1.2rem;
  cursor: pointer;
  font-size: 0.95rem;
  transition: background 0.2s;
}

.delete-btn:hover {
  background: #c43030;
}

.loading-text {
  text-align: center;
  color: #b3adad;
  margin-top: 1rem;
}
</style>
