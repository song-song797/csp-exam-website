<template>
  <div class="search-bar">
    <div class="search-icon">🔍</div>
    <input
      type="text"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      placeholder="搜索题目名称、关键词..."
      class="search-input"
    />
    <button v-if="modelValue" @click="$emit('update:modelValue', '')" class="clear-btn">✕</button>
  </div>
</template>

<script setup>
defineProps({ modelValue: { type: String, default: '' } })
defineEmits(['update:modelValue'])
</script>

<style scoped>
.search-bar {
  display: flex; align-items: center;
  background: var(--bg-card); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 0 16px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.search-bar:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
}
.search-icon { font-size: 18px; margin-right: 10px; }
.search-input {
  flex: 1; border: none; background: transparent;
  color: var(--text-primary); font-size: 15px;
  padding: 14px 0; outline: none;
  font-family: inherit;
}
.search-input::placeholder { color: var(--text-muted); }
.clear-btn {
  background: var(--text-muted); color: var(--bg-primary);
  width: 24px; height: 24px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px;
}
.clear-btn:hover { background: var(--text-secondary); }
</style>
