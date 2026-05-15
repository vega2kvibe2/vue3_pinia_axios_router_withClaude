# Vue 3 Todo & Post App (Pinia + vee-validate)

---

## 전체 구조

![전체 구조](./archi_image/1전체구조.png)

`index.html` → `main.js` → `App.vue` 순서로 앱이 부팅됩니다.
`main.js`에서 **Pinia**와 **Vue Router**를 함께 등록하며, `App.vue`는 상단 네비게이션(Home · About · Posts · New Post)과 `<RouterView>`를 담당합니다.

**라우트 구성**

| 경로 | 컴포넌트 | 설명 |
|------|----------|------|
| `/` | `HomeView` | Todo 기능 (HelloWorld + 4개 컴포넌트) |
| `/about` | `AboutView` | 환경변수 · Tech Stack 표시 |
| `/posts` | `PostList` | 게시글 목록 (child route 포함) |
| `/posts/:id` | `PostDetail` | 게시글 상세 · 삭제 (PostList 내 중첩 렌더링) |
| `/posts/new` | `PostNew` ✨ | 게시글 등록 폼 (vee-validate + Yup 유효성 검사) |

상태 관리는 `todo store` / `post store` 두 개의 Pinia store로 분리되며, 각 store는 `api/` 레이어(axios + `VITE_API_BASE_URL`)를 통해 Express 백엔드(port 4500)와 통신합니다.

---

## 디렉토리 구조

![디렉토리 구조](./archi_image/3디렉토리구조.png)

```
src/
├── main.js
├── App.vue                ← ✨ "New Post" 네비 링크 추가
│
├── router/
│   └── index.js           ← ✨ /posts/new 라우트 추가 (PostNew 이전에 선언)
│
├── stores/
│   ├── todo.js
│   └── post.js            ← addPost() 그대로 재사용
│
├── api/
│   ├── todo.js
│   └── post.js            ← create() 그대로 재사용
│
├── views/
│   ├── HomeView.vue
│   ├── AboutView.vue
│   ├── PostList.vue
│   ├── PostDetail.vue
│   └── PostNew.vue        ← ✨ 신규. vee-validate + Yup 폼
│
└── components/
    ├── HelloWorld.vue
    ├── TodoHeader.vue
    ├── TodoInput.vue
    ├── TodoList.vue
    └── TodoFooter.vue
```

> **라우트 선언 순서 주의**: `/posts/new`는 반드시 `/posts/:id`보다 앞에 선언해야 합니다.
> 그렇지 않으면 동적 라우트 `:id`가 `"new"` 문자열을 가로챕니다.

---

## Post 데이터 흐름 (PostNew 추가)

![Post 데이터 흐름](./archi_image/4데이터흐름.png)

**[기존] PostList / PostDetail**

| 컴포넌트 | 훅 / 이벤트 | 액션 | HTTP |
|----------|-------------|------|------|
| `PostList` | `onBeforeMount` | `store.fetchPosts()` | `GET /api/posts` |
| `PostDetail` | `onBeforeMount` | `store.fetchPost(id)` | `GET /api/posts/:id` |
| `PostDetail` | Delete 클릭 | `store.removePost(id)` | `DELETE /api/posts/:id` → `router.push('/posts')` |

**[신규] PostNew**

```
폼 입력  →  vee-validate 실시간 검증
Save 클릭  →  handleSubmit() 전체 검증
  ├─ (성공) store.addPost(email, title)
  │         → postApi.create(email, title)  →  POST /api/posts
  │         → postItems.value = 서버 반환 전체 배열
  │         → router.push('/posts')
  └─ (실패) errors 객체 업데이트  →  UI에 에러 메시지 표시
```

---

## Vee-Validate 다이어그램

![Vee-Validate 다이어그램](./archi_image/2Vee-Validate다이어그램.png)

`PostNew.vue`의 폼 유효성 검사 흐름입니다.

1. **Yup schema** — `email: string().email().required()` / `title: string().required()` 규칙 정의
2. **`useForm()`** — schema를 주입받아 `errors` 반응형 객체와 `handleSubmit` 반환
3. **`defineField()`** — 각 필드의 `[값, attrs]` 쌍 반환
4. **`<input>` 바인딩** — `v-model="email"` + `v-bind="emailAttrs"` 로 실시간 검증 연결
5. **`errors.email / .title`** — `v-show`로 에러 메시지 자동 표시
6. **`handleSubmit()`** — 모든 필드 통과 시에만 콜백 실행 → `store.addPost()` 호출

> 검증 실패 시 submit이 차단되고, `errors` 객체가 업데이트되어 에러 메시지가 표시됩니다.

---

## Yup / vee-validate 역할 분리

![Yup vee-validate 설명](./archi_image/5yup_vee-validate설명.png)

| 라이브러리 | 역할 | 핵심 코드 |
|------------|------|-----------|
| **Yup** | 스키마 정의 (어떤 규칙?) | `yup.string().email().required()` |
| **vee-validate** | Vue와 연결 (언제, 어떻게 검증?) | `useForm`, `defineField`, `handleSubmit` |

---

## 코드 흐름 3단계

### ① 스키마 정의 (Yup)

![검증 흐름 1](./archi_image/5검증흐름_1.png)

```js
const schema = yup.object({
  email: yup.string()
    .email('유효한 이메일을 입력하세요')   // 형식 검사
    .required('이메일은 필수입니다'),       // 필수 검사
  title: yup.string()
    .required('제목은 필수입니다'),
})
```

### ② 폼 연결 (vee-validate)

```js
const { defineField, handleSubmit, errors } = useForm({
  validationSchema: schema   // Yup 스키마를 vee-validate에 주입
})

// defineField → [반응형 값, input 바인딩 속성] 반환
const [email, emailAttrs] = defineField('email')
const [title, titleAttrs] = defineField('title')
```

### ③ 템플릿 바인딩

![검증 흐름 2](./archi_image/6검증흐름_2.png)

```html
<input v-model="email" v-bind="emailAttrs" />
<!-- v-model="email"    → 값 양방향 바인딩 -->
<!-- v-bind="emailAttrs" → onBlur 등 검증 트리거 이벤트 자동 부착 -->

<div v-show="errors.email">{{ errors.email }}</div>
<!-- errors는 반응형 → 검증 실패 시 자동으로 메시지 표시 -->
```

**`handleSubmit`의 역할**

```js
const onSubmit = handleSubmit(async (values) => {
  // 이 콜백은 모든 필드가 검증을 통과했을 때만 실행됨
  await store.addPost(values.email, values.title)
  router.push('/posts')
})
```

---

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
