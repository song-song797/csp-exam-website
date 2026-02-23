<template>
  <div class="exam-card" @click="$router.push({ name: 'exam-detail', params: { id: exam.examNumber } })">
    <div class="card-header">
      <div class="exam-badge" :class="{ mock: exam.isMock }">
        {{ exam.isMock ? '模拟' : `第${exam.examNumber}次` }}
      </div>
      <div class="exam-date" v-if="!exam.isMock">{{ exam.year }}年{{ exam.month }}月</div>
      <div class="exam-date" v-else>模拟试卷</div>
    </div>
    <h3 class="card-title">{{ exam.title }}</h3>
    <div class="card-meta">
      <span>⏱ {{ exam.duration }}分钟</span>
      <span>📝 {{ exam.problemCount }}题</span>
      <span>💯 {{ exam.totalScore }}分</span>
      <span>📦 {{ exam.fileSize }}</span>
    </div>
    <ul class="problem-list">
      <li v-for="p in exam.problems" :key="p.number" class="problem-item">
        <span class="problem-number" :class="p.difficulty">T{{ p.number }}</span>
        <span class="problem-title">{{ p.title }}</span>
        <span class="problem-score">{{ p.score }}分</span>
      </li>
    </ul>
    <div class="card-actions">
      <button class="btn btn-primary" @click.stop="viewExam">📄 查看真题</button>
      <button class="btn btn-outline" @click.stop="downloadExam">📥 下载</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const props = defineProps({ exam: { type: Object, required: true } })
const router = useRouter()
const viewExam = () => router.push({ name: 'exam-detail', params: { id: props.exam.examNumber } })
const downloadExam = async () => {
  const base = import.meta.env.BASE_URL
  try {
    const response = await fetch(`${base}papers/${props.exam.fileName}`)
    const blob = await response.blob()
    const htmlBlob = new Blob([blob], { type: 'text/html' })
    const url = URL.createObjectURL(htmlBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = props.exam.fileName
    a.click()
    URL.revokeObjectURL(url)
  } catch (err) {
    console.error('下载失败:', err)
  }
}
</script>

<style scoped>
.exam-card {
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 20px;
  cursor: pointer; transition: all 0.3s ease;
}
.exam-card:hover {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow), var(--shadow);
  transform: translateY(-2px);
}
.card-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.exam-badge {
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  color: white; padding: 4px 12px; border-radius: 20px;
  font-size: 13px; font-weight: 600;
  box-shadow: 0 2px 8px var(--accent-glow);
}
.exam-badge.mock { background: linear-gradient(135deg, var(--warning), #fbbf24); box-shadow: 0 2px 8px rgba(245, 158, 11, 0.2); }
.exam-date { color: var(--text-muted); font-size: 13px; }
.card-title { font-size: 16px; font-weight: 600; margin-bottom: 10px; color: var(--text-primary); }
.card-meta {
  display: flex; flex-wrap: wrap; gap: 12px;
  font-size: 13px; color: var(--text-muted);
  margin-bottom: 14px;
}
.problem-list { list-style: none; display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
.problem-item {
  display: flex; align-items: center; gap: 8px;
  font-size: 14px; color: var(--text-secondary);
}
.problem-number {
  width: 32px; height: 22px; border-radius: 4px;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px; font-weight: 700; flex-shrink: 0;
}
.problem-number.easy { background: rgba(16,185,129,0.15); color: var(--success); }
.problem-number.medium { background: rgba(245,158,11,0.15); color: var(--warning); }
.problem-number.hard { background: rgba(239,68,68,0.15); color: var(--danger); }
.problem-title { flex: 1; }
.problem-score { color: var(--text-muted); font-size: 12px; }
.card-actions { display: flex; gap: 8px; }
.btn {
  padding: 8px 16px; border-radius: 8px;
  font-size: 13px; font-weight: 500; flex: 1;
  display: flex; align-items: center; justify-content: center; gap: 4px;
}
.btn-primary { background: var(--accent); color: white; }
.btn-primary:hover { background: var(--accent-light); }
.btn-outline { background: transparent; border: 1px solid var(--border); color: var(--text-secondary); }
.btn-outline:hover { border-color: var(--accent); color: var(--accent-light); }
</style>
