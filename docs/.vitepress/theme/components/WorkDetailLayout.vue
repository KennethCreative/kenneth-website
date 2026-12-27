<script setup lang="ts">
import {computed, onBeforeUnmount, onMounted} from 'vue'
import {useData, withBase} from 'vitepress'

const {frontmatter, page} = useData()

const backUrl = withBase('/works/')
const title = computed(() => String(frontmatter.value.title ?? ''))
const date = computed(() => String(frontmatter.value.date ?? ''))
const headers = computed(() => page.value.headers ?? [])

// 代码块复制按钮
let copyTimer: number | undefined

function copyToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text)
  }
  return new Promise((resolve) => {
    const el = document.createElement('textarea')
    el.value = text
    el.setAttribute('readonly', '')
    el.style.position = 'absolute'
    el.style.left = '-9999px'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
    resolve()
  })
}

function onCopyClick(e: MouseEvent) {
  const btn = (e.target as HTMLElement).closest('.wd-content button.copy')
  if (!btn) return
  const pre = btn.parentElement?.querySelector('pre')
  if (!pre) return
  copyToClipboard(pre.textContent || '').then(() => {
    btn.classList.add('copied')
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => btn.classList.remove('copied'), 2000)
  })
}

onMounted(() => {
  document.addEventListener('click', onCopyClick)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onCopyClick)
})
</script>

<template>
  <section class="work-detail">
    <div class="wrap">
      <div class="wd-head reveal">
        <a class="wd-back" :href="backUrl">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"
                  stroke-linejoin="round"/>
          </svg>
          返回作品
        </a>
        <h1 class="wd-title">{{ title }}</h1>
        <time class="wd-date" v-if="date">{{ date }}</time>
      </div>

      <div class="wd-body reveal">
        <aside class="wd-toc" v-if="headers.length">
          <span class="wd-toc-label">目录</span>
          <ul class="wd-toc-list">
            <li v-for="h in headers" :key="h.link">
              <a :href="h.link" :class="'lv' + h.level">{{ h.title }}</a>
              <ul v-if="h.children && h.children.length" class="wd-toc-sub">
                <li v-for="c in h.children" :key="c.link">
                  <a :href="c.link">{{ c.title }}</a>
                </li>
              </ul>
            </li>
          </ul>
        </aside>

        <article class="wd-content">
          <slot/>
        </article>
      </div>
    </div>
  </section>
</template>