<template>
  <div class="exam-detail" v-if="exam">
    <div class="detail-header">
      <button class="back-btn" @click="$router.push('/')">← 返回列表</button>
      <div class="header-actions">
        <button class="btn btn-primary" @click="downloadExam">📥 下载该试卷</button>
      </div>
    </div>
    
    <div class="iframe-container">
      <div v-if="isLoading" class="loading-state">
        <div class="spinner"></div>
        <p>正在加载试卷...</p>
      </div>
      <!-- 动态加载 public 目录下的 HTML 文件 -->
      <iframe 
        :src="htmlUrl" 
        frameborder="0" 
        class="exam-iframe"
        @load="onIframeLoad"
      ></iframe>
    </div>
  </div>
  <div v-else class="not-found">
    <h2>找不到该试卷</h2>
    <button class="btn btn-primary" @click="$router.push('/')">返回首页</button>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import examsData from '../data/exams.json'

const route = useRoute()
const examId = parseInt(route.params.id)

// 查找当前考试数据
const exam = computed(() => {
  return examsData.exams.find(e => e.examNumber === examId)
})

const isLoading = ref(true)

// 生成对应的HTML文件路径
// 部署到 GitHub Pages 时，路径必须使用 import.meta.env.BASE_URL 以适应相对路径
const htmlUrl = computed(() => {
  if (!exam.value) return ''
  const base = import.meta.env.BASE_URL
  return `${base}papers/${exam.value.fileName}`
})

const onIframeLoad = () => {
  isLoading.value = false
}

const downloadExam = async () => {
  if (!exam.value) return
  try {
    const response = await fetch(htmlUrl.value)
    const blob = await response.blob()
    const htmlBlob = new Blob([blob], { type: 'text/html' })
    const url = URL.createObjectURL(htmlBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = exam.value.fileName
    a.click()
    URL.revokeObjectURL(url)
  } catch (err) {
    console.error('下载失败:', err)
  }
}
</script>

<style scoped>
.exam-detail {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.detail-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 20px;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
}
.back-btn {
  background: transparent; color: var(--text-secondary);
  font-size: 15px; font-weight: 500;
}
.back-btn:hover { color: var(--text-primary); }

.iframe-container {
  flex: 1;
  background: #fff;
  position: relative;
  width: 100%;
}

.exam-iframe {
  width: 100%;
  height: 100%;
  display: block;
}

.loading-state {
  position: absolute; inset: 0;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  background: var(--bg-card); color: var(--text-muted);
}
.spinner {
  width: 40px; height: 40px;
  border: 3px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}
@keyframes spin { to { transform: rotate(360deg); } }

.not-found { text-align: center; padding: 100px 0; }
.not-found h2 { margin-bottom: 20px; color: var(--text-primary); }

/* 复用公共按钮样式 */
.btn {
  padding: 8px 16px; border-radius: 8px;
  font-size: 13px; font-weight: 500;
  cursor: pointer; border: none;
}
.btn-primary { background: var(--accent); color: white; }
.btn-primary:hover { background: var(--accent-light); }
</style>
