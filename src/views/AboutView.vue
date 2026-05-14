<script setup>
const mode = import.meta.env.VITE_MODE
const apiUrl = import.meta.env.VITE_API_BASE_URL
</script>

<template>
  <div class="about">
    <h1>About</h1>

    <div class="card">
      <div class="card-header">
        <i class="fas fa-server"></i>
        <span>환경 정보</span>
      </div>
      <ul>
        <li>
          <i class="fas fa-circle-dot checkIcon"></i>
          실행 모드 : <strong class="mode-badge">{{ mode }}</strong>
        </li>
        <li>
          <i class="fas fa-link checkIcon"></i>
          API URL : <code class="api-url">{{ apiUrl }}</code>
        </li>
      </ul>
    </div>

    <div class="card">
      <div class="card-header">
        <i class="fas fa-check-circle"></i>
        <span>TODO it!</span>
      </div>
      <p>Vue 3 + Pinia 기반의 심플한 할 일 관리 앱입니다.<br>할 일을 추가하고, 완료 처리하거나 삭제할 수 있습니다.</p>
    </div>

    <div class="card">
      <div class="card-header">
        <i class="fas fa-layer-group"></i>
        <span>Tech Stack</span>
      </div>
      <ul>
        <li><i class="fas fa-check checkIcon"></i> Vue 3 (Composition API)</li>
        <li><i class="fas fa-check checkIcon"></i> Pinia</li>
        <li><i class="fas fa-check checkIcon"></i> Vue Router</li>
        <li><i class="fas fa-check checkIcon"></i> LocalStorage</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.about {
  max-width: 480px;
  margin: 0 auto;
  text-align: left;
}

h1 {
  color: #2F3852;
  font-weight: 900;
  margin: 2.5rem 0.6rem 1.5rem;
  text-align: left;
}

.card {
  background: white;
  border-radius: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  margin: 0 0.6rem 1rem;
  padding: 1.2rem 1.2rem;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1rem;
  color: white;
  background: linear-gradient(to right, #6478FB, #8763FB);
  border-radius: 4px;
  padding: 0.4rem 0.8rem;
  margin-bottom: 1rem;
}

.card p {
  color: #2c3e50;
  line-height: 1.7;
  margin: 0;
  padding: 0 0.2rem;
}

.card ul {
  list-style: none;
  padding: 0 0.2rem;
  margin: 0;
}

.card ul li {
  color: #2c3e50;
  line-height: 2;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.checkIcon {
  color: #6478FB;
  font-size: 0.85rem;
}

.mode-badge {
  background: linear-gradient(to right, #6478FB, #8763FB);
  color: white;
  border-radius: 4px;
  padding: 0.1rem 0.6rem;
  font-size: 0.85rem;
  margin-left: 0.3rem;
}

.api-url {
  color: #62acde;
  font-size: 0.85rem;
  margin-left: 0.3rem;
  word-break: break-all;
}
</style>
