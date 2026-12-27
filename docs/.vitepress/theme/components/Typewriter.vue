<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref} from 'vue'

const props = defineProps<{ phrases: string[] }>()

const text = ref(props.phrases[0] || '')
let timer: ReturnType<typeof setTimeout> | null = null

onMounted(() => {
  const phrases = props.phrases.filter(Boolean)
  if (!phrases.length) return

  let pi = 0
  let ci = phrases[0].length // 首句已完整展示，与占位文案一致
  let deleting = true        // 下一步从删除开始，避免「整句→单字」的跳变

  const tick = () => {
    const cur = phrases[pi]
    let delay = 78
    if (deleting) {
      ci--
      if (ci <= 0) {
        ci = 0
        deleting = false
        pi = (pi + 1) % phrases.length
        delay = 400
      } else {
        delay = 42
      }
    } else {
      ci++
      if (ci >= cur.length) {
        ci = cur.length
        deleting = true
        delay = 1600
      }
    }
    text.value = cur.slice(0, ci)
    timer = setTimeout(tick, delay)
  }
  timer = setTimeout(tick, 2000)
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div class="hero-type">
    <span class="type-text">{{ text }}</span>
    <span class="cursor"></span>
  </div>
</template>