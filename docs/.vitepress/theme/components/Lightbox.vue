<!-- 灯箱（Lightbox）组件，用于在画廊中预览图片 -->
<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref} from 'vue'

const open = ref(false)
const cls = ref('ph-a')
const name = ref('')
const dim = ref('')

function openLightbox(item: HTMLElement) {
  cls.value = item.dataset.cls || 'ph-a'
  name.value = item.dataset.name || ''
  dim.value = item.dataset.dim || ''
  open.value = true
}

function close() {
  open.value = false
}

function onDocumentClick(e: MouseEvent) {
  const item = (e.target as HTMLElement).closest('.g-item')
  if (item) openLightbox(item as HTMLElement)
}

function onDocumentKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

function onBackdrop(e: MouseEvent) {
  if (e.target === e.currentTarget) close()
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
})
</script>

<template>
  <div class="lightbox" :class="{ open }" @click="onBackdrop">
    <button class="lb-close" @click.stop="close">×</button>
    <div class="lb-ph ph" :class="cls">
      <svg viewBox="0 0 400 300" preserveAspectRatio="none">
        <rect width="400" height="300" fill="none"/>
        <circle cx="200" cy="150" r="70" fill="rgba(255,255,255,.10)"/>
        <polygon points="120,210 180,120 250,210" fill="rgba(255,255,255,.14)"/>
      </svg>
      <div class="ph-label">
        <div class="ph-tag">预览</div>
        <div class="ph-name">{{ name }}</div>
        <div class="ph-dim">{{ dim }}</div>
      </div>
    </div>
  </div>
</template>