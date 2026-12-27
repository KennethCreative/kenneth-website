<script setup lang="ts">
import {computed} from 'vue'
import {withBase} from 'vitepress'
import Placeholder from './Placeholder.vue'

const props = defineProps<{
  id: string
  cat: string
  variant?: string
  svg?: string
  name: string
  title: string
  desc: string
  tags: string[]
  year: string
  link: string
  linkText: string
}>()

const BADGE_LABEL: Record<string, string> = {
  solo: '个人作品',
  team: '团队作品',
  wip: '进行中',
}

const badge = computed(() => BADGE_LABEL[props.cat] || props.cat)

const href = computed(() => {
  const l = props.link
  if (!l || l.startsWith('#') || /^(https?:)?\/\//.test(l)) return l
  return withBase(l)
})
</script>

<template>
  <article class="work-card reveal" :data-cat="cat">
    <!-- 占位符 -->
    <Placeholder :variant="variant" :svg="svg">
      <div class="ph-label">
        <div class="ph-tag">Cover</div>
        <div class="ph-name">{{ name }}</div>
      </div>
    </Placeholder>
    <!-- 作品主体 -->
    <div class="work-body">
      <div class="work-top">
        <span class="work-id">{{ id }}</span>
        <span class="badge" :class="cat">{{ badge }}</span>
      </div>
      <h3>{{ title }}</h3>
      <p>{{ desc }}</p>
      <div class="tags">
        <span v-for="t in tags" :key="t" class="tag">{{ t }}</span>
      </div>
      <div class="work-foot">
        <span class="yr">{{ year }}</span>
        <a class="link-arrow" :href="href">{{ linkText }}
          <svg viewBox="0 0 24 24">
            <path d="M5 12h14M13 6l6 6-6 6"/>
          </svg>
        </a>
      </div>
    </div>
  </article>
</template>