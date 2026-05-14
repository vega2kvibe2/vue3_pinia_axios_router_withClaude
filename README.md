# Vue 3 Todo App with Pinia

## 프로젝트 생성 과정 (create-vue)

```sh
npm create vue@latest
```

```
Need to install the following packages:
create-vue@3.22.3
Ok to proceed? (y) y

> npx
> create-vue

┌  Vue.js - The Progressive JavaScript Framework
│
◆  Project name (target directory):
│  vue3-todo-pinia
◇  Use TypeScript?
│  No
│
◆  Select features to include in your project:
│  ◻ JSX Support
│  ◼ Router (SPA development)
│  ◼ Pinia (state management)
│  ◻ Vitest (unit testing)
│  ◻ End-to-End Testing
│  ◼ Linter (error prevention)
│  ◼ Prettier (code formatting)
└
◆  Select experimental features to include in your project:
│  ◻ Replace Prettier with Oxfmt
│  ◻ Vue 3.6 (beta)
└
◆  Skip all example code and start with a blank Vue project?
│  ● Yes / ○ No
└
Scaffolding project in C:\vue3-todo-pinia...
│
└  Done. Now run:

   cd vue3-todo-pinia
   npm install
   npm run format
   npm run dev

| Optional: Initialize Git in your project directory with:

   git init && git add -A && git commit -m "initial commit"
```

---

## 전체 구조

![전체 구조](./archi_image/1전체구조.png)

`index.html` → `main.js` → `App.vue` 순서로 앱이 부팅됩니다.
`main.js`에서 **Pinia**와 **Vue Router**를 함께 등록하며, `App.vue`는 상단 네비게이션과 `<RouterView>`만 담당하는 껍데기 역할을 합니다.

라우터는 세 가지 경로를 처리합니다.

- `/` → `HomeView` : Todo 기능 (HelloWorld + 4개 컴포넌트)
- `/about` → `AboutView` : 환경변수 · Tech Stack 표시
- `/posts` → `PostList` (child route `/posts/:id` → `PostDetail`)

상태 관리는 두 개의 Pinia store로 분리되어 있고, 각 store는 `api/` 레이어를 통해 Express 백엔드(`todo_post.js`, port 4500)와 통신합니다. API의 baseURL은 `.env.development` / `.env.production` 파일로 환경별로 분리됩니다.

---

## 디렉토리 구조

![디렉토리 구조](./archi_image/2디렉토리구조.png)

```
project/
├── index.html                 ← 앱 진입점, #app 마운트 포인트
├── .env.development           ← 개발용 환경변수 (localhost:4500)
├── .env.production            ← 프로덕션 환경변수 (실서버 URL)
│
├── src/
│   ├── main.js                ← createApp · Pinia · Router 등록
│   ├── App.vue                ← 루트 컴포넌트, 네비게이션 + RouterView
│   │
│   ├── router/
│   │   └── index.js           ← 라우트 정의 (/, /about, /posts/:id)
│   │
│   ├── stores/                ← Pinia 전역 상태
│   │   ├── todo.js            ← todoItems, isLoading + CRUD 액션
│   │   └── post.js            ← postItems, currentPost + CRUD 액션
│   │
│   ├── api/                   ← axios 인스턴스 & API 호출 함수
│   │   ├── todo.js            ← todoApi (getAll/create/remove/toggle/clearAll)
│   │   └── post.js            ← postApi (getAll/getOne/create/remove)
│   │
│   ├── views/                 ← 라우터가 렌더링하는 페이지 단위 컴포넌트
│   │   ├── HomeView.vue       ← / 경로, HelloWorld + Todo 컴포넌트 조합
│   │   ├── AboutView.vue      ← /about, 환경변수·스택 정보 표시
│   │   ├── PostList.vue       ← /posts, 게시글 목록 + child router-view
│   │   └── PostDetail.vue     ← /posts/:id, 게시글 상세·삭제
│   │
│   └── components/            ← 재사용 UI 컴포넌트
│       ├── HelloWorld.vue     ← 앱 소개 타이틀
│       ├── TodoHeader.vue     ← "TODO it!" 헤더
│       ├── TodoInput.vue      ← 입력창 + 유효성 Modal
│       ├── TodoList.vue       ← 투두 목록 렌더링 (toggle/delete)
│       └── TodoFooter.vue     ← "Clear All" 버튼
│
└── todo_post.js               ← Express 백엔드 (port 4500)
                                  /api/todos, /api/posts REST API
```

---

## Todo 데이터 흐름

![Todo 데이터 흐름](./archi_image/3Todo데이터흐름.png)

컴포넌트가 store 액션을 호출하면 store가 axios API를 호출하고, Express가 응답한 **전체 배열**로 `todoItems`를 덮어씁니다. `todoItems`는 `ref`이므로 변경 즉시 `TodoList`가 자동으로 리렌더링됩니다.

| 컴포넌트 | 호출 액션 | HTTP | 설명 |
|----------|-----------|------|------|
| `TodoInput` | `store.addTodo(item)` | `POST /api/todos` | todos 배열에 push 후 전체 반환 |
| `TodoList` | `store.toggleComplete(todo)` | `PATCH /api/todos/:id` | completed 반전 후 전체 반환 |
| `TodoList` | `store.removeTodo(id)` | `DELETE /api/todos/:id` | 해당 항목 삭제 후 전체 반환 |
| `TodoFooter` | `store.clearTodo()` | `DELETE /api/todos` | 전체 삭제, 빈 배열 반환 |

---

## Post 데이터 흐름

![Post 데이터 흐름](./archi_image/4Post데이터흐름.png)

Post는 **목록(PostList)**과 **상세(PostDetail)**가 중첩 라우트(`/posts`, `/posts/:id`)로 구성됩니다. PostDetail은 PostList 내부의 `<router-view>`에 렌더링되므로, 목록과 상세가 동시에 화면에 표시됩니다.

| 컴포넌트 | 동작 | HTTP | 설명 |
|----------|------|------|------|
| `PostList` (마운트 시) | `store.fetchPosts()` | `GET /api/posts` | 전체 목록 조회 → `postItems` 갱신 |
| `PostList` (항목 클릭) | `router.push('/posts/:id')` | — | PostDetail 중첩 렌더링 |
| `PostDetail` (마운트 시) | `store.fetchPost(id)` | `GET /api/posts/:id` | 단건 조회 → `currentPost` 갱신 |
| `PostDetail` (Delete 클릭) | `store.removePost(id)` | `DELETE /api/posts/:id` | 삭제 후 `router.push('/posts')` |

> **깜빡임 방지**: `isLoading`을 `isListLoading` / `isDetailLoading`으로 분리하여 PostDetail 로딩 시 PostList 목록이 사라지지 않도록 처리했습니다.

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
