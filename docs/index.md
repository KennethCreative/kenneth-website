---
title: 首页
---

<script setup>
import { withBase } from 'vitepress'
import { onMounted } from 'vue'

const homeUrl = withBase('/home/')

onMounted(() => {
  window.location.replace(homeUrl)
})
</script>

<p>正在跳转到 <a :href="homeUrl">首页</a>…</p>