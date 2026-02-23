<template>
  <div class="home-view">
    <div class="hero-section">
      <h1 class="hero-title">CCF CSP 认证历次真题库</h1>
      <p class="hero-subtitle">收录第1次至第40次历年真题，助力算法竞赛与考研复试</p>
      <div class="search-container">
        <SearchBar v-model="searchQuery" />
        <FilterPanel
          v-model:year="filterYear"
          v-model:difficulty="filterDifficulty"
          v-model:sort="sortOrder"
          :years="availableYears"
        />
      </div>
    </div>

    <div class="exam-results">
      <div class="results-header">
        <h2>共找到 {{ filteredExams.length }} 套试卷</h2>
      </div>
      
      <div v-if="filteredExams.length > 0" class="exam-grid">
        <ExamCard 
          v-for="exam in filteredExams" 
          :key="exam.id" 
          :exam="exam" 
        />
      </div>
      
      <div v-else class="empty-state">
        <div class="empty-icon">📭</div>
        <h3>没有找到匹配的真题</h3>
        <p>请尝试更改搜索关键词或筛选条件</p>
        <button class="btn btn-primary" @click="resetFilters">重置筛选</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchBar from '../components/SearchBar.vue'
import FilterPanel from '../components/FilterPanel.vue'
import ExamCard from '../components/ExamCard.vue'
import examsData from '../data/exams.json'

// 所有的真题数据
const allExams = examsData.exams

// 状态
const searchQuery = ref('')
const filterYear = ref('')
const filterDifficulty = ref('')
const sortOrder = ref('desc') // desc: 最新优先, asc: 最早优先

// 提取所有年份供筛选
const availableYears = computed(() => {
  const years = new Set()
  allExams.forEach(exam => {
    if (exam.year && exam.year > 0) years.add(exam.year)
  })
  return Array.from(years).sort((a, b) => b - a)
})

// 过滤和排序逻辑
const filteredExams = computed(() => {
  let result = [...allExams]

  // 1. 搜索词匹配 (匹配考试标题或题目名称)
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(exam => {
      const matchTitle = exam.title.toLowerCase().includes(query)
      const matchProblems = exam.problems.some(p => p.title.toLowerCase().includes(query))
      return matchTitle || matchProblems
    })
  }

  // 2. 年份筛选
  if (filterYear.value) {
    result = result.filter(exam => exam.year === parseInt(filterYear.value))
  }

  // 3. 难度筛选 (如果选了某难度，则该套题必须包含该难度的题目)
  if (filterDifficulty.value) {
    result = result.filter(exam => 
      exam.problems.some(p => p.difficulty === filterDifficulty.value)
    )
  }

  // 4. 排序
  result.sort((a, b) => {
    if (sortOrder.value === 'desc') {
      return b.examNumber - a.examNumber // 考试次数大的排前面
    } else {
      return a.examNumber - b.examNumber // 考试次数小的排前面
    }
  })

  return result
})

// 重置所有筛选
const resetFilters = () => {
  searchQuery.value = ''
  filterYear.value = ''
  filterDifficulty.value = ''
}
</script>

<style scoped>
.hero-section {
  text-align: center;
  padding: 40px 0 60px;
  background: radial-gradient(circle at center, rgba(79, 70, 229, 0.05) 0%, transparent 70%);
}
.hero-title {
  font-size: 36px; font-weight: 800;
  margin-bottom: 16px;
  background: linear-gradient(to right, #0f172a, #4f46e5);
  -webkit-background-clip: text;
  color: transparent;
}
.hero-subtitle {
  color: var(--text-secondary);
  font-size: 16px; margin-bottom: 40px;
}
.search-container {
  max-width: 800px;
  margin: 0 auto;
  text-align: left;
}

.results-header {
  margin-bottom: 24px;
  border-bottom: 1px solid var(--border);
  padding-bottom: 16px;
}
.results-header h2 { font-size: 18px; font-weight: 600; }

.exam-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 24px;
}

.empty-state {
  text-align: center; padding: 80px 0;
  background: var(--bg-card); border-radius: var(--radius);
  border: 1px dashed var(--border);
}
.empty-icon { font-size: 48px; margin-bottom: 16px; }
.empty-state h3 { font-size: 18px; margin-bottom: 8px; }
.empty-state p { color: var(--text-muted); margin-bottom: 24px; font-size: 14px; }
.empty-state .btn { max-width: 200px; margin: 0 auto; }

@media (max-width: 768px) {
  .hero-title { font-size: 28px; }
  .exam-grid { grid-template-columns: 1fr; }
}
</style>
