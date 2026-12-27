<!-- 灯箱（Lightbox）组件，用于在画廊中预览图片 -->
<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref} from 'vue'

const open = ref(false)
const src = ref('')
const name = ref('')
const dim = ref('')

function openLightbox(item: HTMLElement) {
  src.value = item.dataset.src || ''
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
    <figure class="lb-figure">
      <img class="lb-img" :src="src" :alt="name">
      <figcaption class="lb-caption">
        <span class="lb-name">{{ name }}</span>
        <span class="lb-dim">{{ dim }}</span>
      </figcaption>
    </figure>
  </div>
</template>