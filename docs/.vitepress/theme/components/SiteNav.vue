<script setup lang="ts">
import {computed, onBeforeUnmount, onMounted, ref, watch} from 'vue'
import {useData, useRoute, withBase} from 'vitepress'
import {useTheme} from '../composables/useTheme'

const route = useRoute()
const {page} = useData()
const {icon, label, init: initTheme, cycle} = useTheme()

const NAV_ITEMS = [
  {key: 'home', label: '首页', path: '/home/'},
  {key: 'works', label: '作品', path: '/works/'},
  {key: 'gallery', label: '影集', path: '/gallery/'},
  {key: 'journal', label: '碎片', path: '/journal/'},
  {key: 'about', label: '关于', path: '/about/'},
]

const activePage = computed(() => {
  // relativePath 相对 docs/ 目录（不含 base 前缀），取第一段作为分类
  const rel = (page.value.relativePath || '').replace(/\.md$/, '')
  const first = rel.split('/')[0]
  if (!first || first === 'index') return 'home'
  return first
})

const menuOpen = ref(false)
const navEl = ref<HTMLElement | null>(null)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function updateNavState() {
  if (!navEl.value) return
  // 首页顶部是深色 hero，用浅色文字；其余页面顶部为浅色背景，始终用深色文字（scrolled 态）
  const onLightPage = activePage.value !== 'home'
  if (onLightPage || window.scrollY > 40) navEl.value.classList.add('scrolled')
  else navEl.value.classList.remove('scrolled')
}

const onScroll = () => updateNavState()

onMounted(() => {
  initTheme()
  updateNavState()
  window.addEventListener('scroll', onScroll, {passive: true})
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(
    () => route.path,
    () => {
      menuOpen.value = false
      updateNavState()
    }
)
</script>

<template>
  <header class="nav" id="nav" ref="navEl">
    <div class="nav-inner">
      <!-- logo + 品牌标志 -->
      <a class="brand" :href="withBase('/home/')">
        <img class="brand-mark" :src="withBase('/icons/logo.png')" alt="Kenneth">
        <span class="brand-text">Kenneth 的技术小站</span>
      </a>
      <!-- 导航链接 -->
      <nav class="nav-links">
        <a v-for="item in NAV_ITEMS" :key="item.key" :href="withBase(item.path)"
           :class="{ active: activePage === item.key }">{{ item.label }}</a>
      </nav>
      <!-- 操作按钮 -->
      <div class="nav-actions">
        <!-- GitHub 按钮 -->
        <a class="icon-btn" href="https://github.com/kennethcreative" target="_blank" aria-label="GitHub">
          <svg viewBox="0 0 24 24">
            <path
                d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.09.68-.22.68-.48v-1.7c-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5.02-.35c1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
                fill="currentColor" stroke="none"/>
          </svg>
        </a>
        <!-- 切换主题按钮 -->
        <button class="icon-btn" :aria-label="'切换主题（当前：' + label + '）'"
                :title="label" @click="cycle" v-html="icon"></button>
        <!-- 导航菜单按钮（汉堡菜单，适配移动端） -->
        <button class="burger" id="navBurger"
                :class="{ open: menuOpen }" :aria-expanded="menuOpen"
                aria-label="打开菜单" @click="toggleMenu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- 移动端导航菜单 -->
  <div class="mobile-menu" :class="{ open: menuOpen }">
    <a v-for="item in NAV_ITEMS" :key="item.key"
       :href="withBase(item.path)"
       :class="{ active: activePage === item.key }"
       @click="menuOpen = false">{{ item.label }}</a>
  </div>
</template>