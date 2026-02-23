<template>
  <div class="filter-panel">
    <div class="filter-group">
      <label class="filter-label">年份</label>
      <select :value="year" @change="$emit('update:year', $event.target.value)" class="filter-select">
        <option value="">全部年份</option>
        <option v-for="y in years" :key="y" :value="y">{{ y }}年</option>
      </select>
    </div>
    <div class="filter-group">
      <label class="filter-label">难度</label>
      <div class="difficulty-btns">
        <button
          v-for="d in difficulties" :key="d.value"
          :class="['diff-btn', { active: difficulty === d.value }]"
          @click="$emit('update:difficulty', difficulty === d.value ? '' : d.value)"
        >{{ d.label }}</button>
      </div>
    </div>
    <div class="filter-group">
      <label class="filter-label">排序</label>
      <select :value="sort" @change="$emit('update:sort', $event.target.value)" class="filter-select">
        <option value="desc">最新优先</option>
        <option value="asc">最早优先</option>
      </select>
    </div>
  </div>
</template>

<script setup>
defineProps({
  year: { type: String, default: '' },
  difficulty: { type: String, default: '' },
  sort: { type: String, default: 'desc' },
  years: { type: Array, default: () => [] }
})
defineEmits(['update:year', 'update:difficulty', 'update:sort'])
const difficulties = [
  { value: 'easy', label: '🟢 简单 (T1-T2)' },
  { value: 'medium', label: '🟡 中等 (T3)' },
  { value: 'hard', label: '🔴 困难 (T4-T5)' }
]
</script>

<style scoped>
.filter-panel {
  display: flex; flex-wrap: wrap; gap: 16px;
  align-items: flex-end;
  padding: 16px 0;
}
.filter-group { display: flex; flex-direction: column; gap: 6px; }
.filter-label { font-size: 12px; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
.filter-select {
  background: var(--bg-card); border: 1px solid var(--border);
  color: var(--text-primary); padding: 8px 12px;
  border-radius: 8px; font-size: 14px; font-family: inherit;
  outline: none; cursor: pointer; min-width: 140px;
}
.filter-select:focus { border-color: var(--accent); }
.filter-select option { background: var(--bg-secondary); }
.difficulty-btns { display: flex; gap: 6px; }
.diff-btn {
  padding: 6px 12px; border-radius: 8px;
  font-size: 13px; font-weight: 500;
  background: var(--bg-card); color: var(--text-secondary);
  border: 1px solid var(--border);
}
.diff-btn:hover { border-color: var(--accent); color: var(--text-primary); }
.diff-btn.active { background: var(--accent); color: white; border-color: var(--accent); }

@media (max-width: 640px) {
  .filter-panel { flex-direction: column; }
  .difficulty-btns { flex-wrap: wrap; }
}
</style>
