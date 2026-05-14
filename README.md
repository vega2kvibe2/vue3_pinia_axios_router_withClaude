# Vue 3 Todo App with Pinia

## 전체 흐름 요약

![Vue Todo App 전체 구조](./archi_image/전체구조.png)

`main.js`가 앱 진입점으로, 세 가지 핵심 요소를 초기화합니다.

| 요소          | 파일              | 역할                                                                                                                  |
| ------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| Pinia Store   | `stores/todo.js`  | 전역 상태 관리. `todoItems` 배열을 보유하고 `addTodo`, `removeTodo`, `toggleComplete`, `clearTodo` 액션을 제공합니다. |
| 루트 컴포넌트 | `App.vue`         | 상단 네비게이션(`RouterLink`)과 `RouterView`를 렌더링합니다.                                                          |
| Vue Router    | `router/index.js` | `/` → `HomeView`, `/about` → `AboutView`(lazy-load)로 라우팅합니다.                                                   |

---

## 컴포넌트 계층

```
HomeView
└── HelloWorld
    ├── TodoHeader   : 타이틀 표시
    ├── TodoInput    : 텍스트 입력 + Enter/버튼으로 store.addTodo() 호출. 빈 입력 시 MyModal 경고창 표시
    ├── TodoList     : store.todoItems를 순회하며 체크/삭제 기능 제공
    └── TodoFooter   : store.clearTodo()를 호출하는 Clear All 버튼
```

---

## 데이터 흐름

```
컴포넌트
  │  상태 읽기 / 액션 호출
  ▼
Pinia Store (stores/todo.js)
  │  axios HTTP 요청
  ▼
api/todo.js
  │
  ▼
백엔드 API (localhost:4500/api/todos)
```

각 컴포넌트는 Pinia store를 통해 상태를 읽고 액션을 호출하며,
store는 `api/todo.js`(axios)를 통해 `localhost:4500/api/todos` 백엔드와 통신합니다.

---
