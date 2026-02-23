<template>
  <header class="app-header">
    <div class="header-inner">
      <router-link to="/" class="logo">
        <span class="logo-icon">📋</span>
        <span class="logo-text">CCF CSP 真题库</span>
      </router-link>
      <nav class="header-nav">
        <span class="nav-badge">{{ examCount }} 套真题</span>
        <a href="https://www.ccf.org.cn" target="_blank" class="nav-link">CCF 官网</a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import examsData from '../data/exams.json'
import { computed } from 'vue'
const examCount = computed(() => examsData.exams.filter(e => !e.isMock).length)
</script>

<style scoped>
.app-header {
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  position: sticky; top: 0; z-index: 100;
  backdrop-filter: blur(12px);
}
.header-inner {
  max-width: 1200px; margin: 0 auto;
  padding: 16px 20px;
  display: flex; align-items: center; justify-content: space-between;
}
.logo {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none; color: var(--text-primary);
}
.logo-icon { font-size: 28px; }
.logo-text { font-size: 20px; font-weight: 700; letter-spacing: -0.5px; }
.header-nav { display: flex; align-items: center; gap: 16px; }
.nav-badge {
  background: var(--accent); color: white;
  padding: 4px 12px; border-radius: 20px;
  font-size: 13px; font-weight: 600;
}
.nav-link {
  color: var(--text-secondary); font-size: 14px;
  transition: color 0.2s;
}
.nav-link:hover { color: var(--accent-light); }
</style>
