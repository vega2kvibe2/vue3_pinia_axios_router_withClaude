import { ref } from 'vue'
import { defineStore } from 'pinia'
import { postApi } from '@/api/post'

export const usePostStore = defineStore('post', () => {
  const postItems = ref([])
  const currentPost = ref(null)
  const isListLoading = ref(false)
  const isDetailLoading = ref(false)

  async function fetchPosts() {
    isListLoading.value = true
    try {
      const { data } = await postApi.getAll()
      postItems.value = data
    } finally {
      isListLoading.value = false
    }
  }

  async function fetchPost(id) {
    isDetailLoading.value = true
    try {
      const { data } = await postApi.getOne(id)
      currentPost.value = data
    } finally {
      isDetailLoading.value = false
    }
  }

  async function addPost(email, title) {
    const { data } = await postApi.create(email, title)
    postItems.value = data
  }

  async function removePost(id) {
    const { data } = await postApi.remove(id)
    postItems.value = data
  }

  return { postItems, currentPost, isListLoading, isDetailLoading, fetchPosts, fetchPost, addPost, removePost }
})
