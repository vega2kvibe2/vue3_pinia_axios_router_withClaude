# Vue 3 Todo App with Pinia

## 전체 구조

![전체 구조](./archi_image/전체구조.png)
`src\stores\todo.js 로 todo Store를 생성함`

## 전체 흐름 요약

![전체 흐름 요약](./archi_image/1전체흐름요약.png)

`main.js`가 Vue 앱, Pinia, Router를 한꺼번에 등록하며 시작됩니다. Router는 `/` → `HomeView`, `/about` → `AboutView`(lazy-load)로 분기하고, `App.vue`의 `RouterView`가 현재 라우트의 뷰를 렌더링합니다. Pinia Store는 등록 즉시 `loadFromStorage()`를 실행해 localStorage 데이터를 복원합니다.

---

## 컴포넌트 계층

![컴포넌트 계층](./archi_image/2컴포넌트계층.png)

`HomeView`와 `HelloWorld`는 Options API(`components: {}` 등록 방식), 나머지 `TodoInput` / `TodoList` / `TodoFooter`는 `<script setup>`(Composition API)으로 작성되어 있습니다. `MyModal`은 `TodoInput` 안에서 `v-if`로 조건부 렌더링되며 `header` / `body` / `footer` 세 개의 named slot을 가집니다.

---

## 데이터 흐름

![데이터 흐름](./archi_image/3데이터흐름.png)

모든 CRUD 액션은 localStorage와 `reactive([]) todoItems` 배열을 항상 동시에 업데이트합니다. 키 구조는 `"todo_항목명"` 문자열이기 때문에 동일한 텍스트의 항목을 추가하면 덮어써지는 특성이 있습니다. `toggleComplete`는 기존 키를 `removeItem`으로 지운 뒤 바뀐 상태로 `setItem`을 다시 호출하는 방식으로 완료 상태를 갱신합니다.

---

## 핵심 특징

> 백엔드 서버 없이 브라우저의 localStorage를 영구 저장소로 사용한다

**① localStorage가 DB 역할** — axios와 서버가 없는 대신 브라우저의 localStorage를 직접 사용합니다. 키는 `"todo_항목명"` 형태의 문자열, 값은 `JSON.stringify`한 객체로 저장하며, 모든 CRUD 동작에서 localStorage와 `todoItems` 배열을 항상 동시에 업데이트합니다.

**② `reactive([])` + splice 패턴** — 변수를 `reactive`로 선언하여 배열을 직접 조작합니다. 삭제/토글 시에도 새 배열을 만들지 않고 `splice(index, 1)`로 기존 배열을 직접 변이시켜 반응형을 유지합니다.

**③ `loadFromStorage()` 즉시 실행** — `defineStore` 내부 마지막 줄에서 `loadFromStorage()`를 바로 호출합니다. 덕분에 `useTodoStore()`를 처음 사용하는 시점에 localStorage 복원이 자동으로 완료되어, 새로고침 후에도 데이터가 유지됩니다. 단, 키가 `"todo_항목명"` 문자열이기 때문에 같은 내용의 항목을 두 번 추가하면 덮어써지는 한계가 있습니다.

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
