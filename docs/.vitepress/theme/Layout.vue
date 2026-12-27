<script setup lang="ts">
import {computed, onMounted, watch, nextTick} from 'vue'
import {Content, useData, useRoute, withBase} from 'vitepress'
import SiteNav from './components/SiteNav.vue'
import SiteFooter from './components/SiteFooter.vue'
import WorkDetailLayout from './components/WorkDetailLayout.vue'
import {initPageEffects} from './composables/usePageEffects'

const route = useRoute()
const {frontmatter} = useData()

const isWorkDetail = computed(() => frontmatter.value.layout === 'work-detail')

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
  <!-- 内容区域：详情页走专用布局，其余走默认 Content -->
  <WorkDetailLayout v-if="isWorkDetail">
    <Content/>
  </WorkDetailLayout>
  <Content v-else/>
  <!-- 页脚 -->
  <SiteFooter/>
</template>