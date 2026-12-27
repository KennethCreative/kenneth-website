<script setup lang="ts">
defineProps<{
  variant?: string // 占位符样式
}>()
</script>

<template>
  <div class="ph" :class="variant">
    <slot/>
  </div>
</template>