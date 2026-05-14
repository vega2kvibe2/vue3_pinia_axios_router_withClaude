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

## Props / Emit 통신 구조

![Props Emit 통신 구조](./archi_image/2props_emit통신구조.png)

## Router 흐름

![Router 흐름](./archi_image/3Router흐름.png)

---

## 전체 흐름 요약

이 버전의 가장 큰 특징은 **Props와 Emit 통신을 하는 구조**입니다. `main.js`는 `createPinia()` 없이 App과 Router만 등록합니다. 대신 `HelloWorld.vue`의 `setup()`이 `todoItems`(reactive 배열)와 모든 CRUD 함수를 직접 소유합니다. localStorage 복원은 `onBeforeMount` 훅에서 처리하며, 자식 컴포넌트들은 props/emit으로만 부모와 통신합니다.

## 컴포넌트 계층

`App.vue`(script setup) → `HomeView`(Options API) → `HelloWorld`(Options API + setup) → 자식 4종 순서로 내려갑니다. 주목할 점은 **API 스타일이 세 가지가 혼재**한다는 것입니다. `TodoInput`과 `TodoList`는 `script setup`, `TodoFooter`와 `TodoHeader`는 Options API의 `setup()` 함수 방식, `HelloWorld`는 Options API 객체 안에 `setup()`을 쓰는 형태입니다. `MyModal`은 `TodoInput` 내부에서 `v-if`로 조건부 렌더링됩니다.

## 데이터 흐름

데이터는 **단방향**으로 흐릅니다. `HelloWorld` → 자식으로는 `:todo-list="todoItems"` props로 내려가고, 자식 → `HelloWorld`로는 네 가지 이벤트로 올라옵니다.

| 이벤트 | 설명 |
|--------|------|
| `emit("add:todo")` | 항목 추가 |
| `emit("remove:todo", item, idx)` | 항목 삭제 |
| `emit("toggle:todo", item, idx)` | 완료 상태 토글 |
| `emit("clear:todo")` | 전체 삭제 |

`HelloWorld` 템플릿에서 `@add:todo="addTodo"` 형태로 수신해 처리하고, 변경된 `todoItems`는 자동으로 props를 통해 `TodoList`에 다시 반영됩니다. localStorage와 reactive 배열은 이전 버전과 동일하게 항상 동시에 업데이트됩니다.
