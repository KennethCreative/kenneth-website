<script setup lang="ts">
import {onMounted, watch, nextTick} from 'vue'
import {Content, useRoute, withBase} from 'vitepress'
import SiteNav from './components/SiteNav.vue'
import SiteFooter from './components/SiteFooter.vue'
import {initPageEffects} from './composables/usePageEffects'

const route = useRoute()

onMounted(() => {
  initPageEffects()
  // 根路径重定向到首页（原 index.md 的脚本逻辑迁移至此）
  if (route.path === '/' || route.path === '/kenneth-website/') {
    window.location.replace(withBase('/home/'))
  }
})

watch(
    () => route.path,
    async () => {
      await nextTick()
      initPageEffects()
    }
)
</script>

<template>
  <!-- 导航栏 -->
  <SiteNav/>
  <!-- 内容区域 -->
  <Content/>
  <!-- 页脚 -->
  <SiteFooter/>
</template>