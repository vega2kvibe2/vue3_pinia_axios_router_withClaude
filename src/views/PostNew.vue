<template>
  <div class="post-container">
    <h1 class="title">New Post</h1>
    <div class="form-card">
      <form @submit="onSubmit">
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" v-model="email" v-bind="emailAttrs" class="form-input" placeholder="이메일을 입력하세요" />
          <div v-show="errors.email" class="error-msg">{{ errors.email }}</div>
        </div>
        <div class="form-group">
          <label class="form-label">Title</label>
          <input type="text" v-model="title" v-bind="titleAttrs" class="form-input" placeholder="제목을 입력하세요" />
          <div v-show="errors.title" class="error-msg">{{ errors.title }}</div>
        </div>
        <div class="form-actions">
          <button type="submit" class="save-btn">
            <i class="fas fa-save"></i> Save
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { usePostStore } from '@/stores/post'

const store = usePostStore()
const router = useRouter()

const { defineField, handleSubmit, errors } = useForm({
  validationSchema: yup.object({
    email: yup.string().email('유효한 이메일을 입력하세요').required('이메일은 필수입니다'),
    title: yup.string().required('제목은 필수입니다'),
  }),
})

const [email, emailAttrs] = defineField('email')
const [title, titleAttrs] = defineField('title')

const onSubmit = handleSubmit(async (values) => {
  await store.addPost(values.email, values.title)
  router.push('/posts')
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

.form-card {
  background: white;
  border-radius: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  padding: 1.8rem 2rem;
  margin: 0 0.6rem;
}

.form-group {
  margin-bottom: 1.2rem;
}

.form-label {
  display: block;
  font-weight: 600;
  color: #62acde;
  margin-bottom: 0.4rem;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  height: 42px;
  padding: 0 0.8rem;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 0.95rem;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #62acde;
}

.error-msg {
  margin-top: 0.4rem;
  color: #de4343;
  font-size: 0.85rem;
}

.form-actions {
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
}

.save-btn {
  background: #62acde;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 0.55rem 2rem;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background 0.2s;
}

.save-btn:hover {
  background: #4a96cc;
}
</style>
