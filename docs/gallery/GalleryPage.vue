<script setup lang="ts">
import Placeholder from '../.vitepress/theme/components/Placeholder.vue'
import Lightbox from '../.vitepress/theme/components/Lightbox.vue'

interface GalleryItem {
  cat: string
  cls: string
  name: string
  dim: string
  meta: string
  emoji: string
  ratio: string
  viewBox: string
  svg: string
}

const GALLERY: GalleryItem[] = [
  {
    cat: 'sky',
    cls: 'ph-d',
    name: '云隙光',
    dim: '2026 · 成都',
    meta: '2026 · 成都',
    emoji: '☁️',
    ratio: '3/4',
    viewBox: '0 0 300 400',
    svg: '<circle cx="150" cy="130" r="60" fill="rgba(255,255,255,.25)"/>'
  },
  {
    cat: 'street',
    cls: 'ph-a',
    name: '旧巷',
    dim: '2026 · 宽窄巷子',
    meta: '2026 · 宽窄巷子',
    emoji: '🏮',
    ratio: '4/3',
    viewBox: '0 0 400 300',
    svg: '<rect x="60" y="90" width="280" height="150" rx="6" fill="rgba(255,255,255,.10)"/>'
  },
  {
    cat: 'nature',
    cls: 'ph-e',
    name: '树影',
    dim: '2026 · 公园',
    meta: '2026 · 人民公园',
    emoji: '🌿',
    ratio: '1/1',
    viewBox: '0 0 300 300',
    svg: '<polygon points="150,80 210,190 90,190" fill="rgba(255,255,255,.18)"/>'
  },
  {
    cat: 'night',
    cls: 'ph-c',
    name: '夜的蓝',
    dim: '2026 · 锦江',
    meta: '2026 · 锦江边',
    emoji: '🌙',
    ratio: '3/4',
    viewBox: '0 0 300 400',
    svg: '<circle cx="220" cy="80" r="30" fill="rgba(255,255,255,.5)"/>'
  },
  {
    cat: 'street',
    cls: 'ph-b',
    name: '暖色黄昏',
    dim: '2026 · 街口',
    meta: '2026 · 街口',
    emoji: '🌇',
    ratio: '4/3',
    viewBox: '0 0 400 300',
    svg: '<rect x="40" y="180" width="320" height="60" rx="4" fill="rgba(255,255,255,.15)"/>'
  },
  {
    cat: 'nature',
    cls: 'ph-f',
    name: '花',
    dim: '2026 · 阳台',
    meta: '2026 · 阳台',
    emoji: '🌸',
    ratio: '1/1',
    viewBox: '0 0 300 300',
    svg: '<circle cx="150" cy="150" r="55" fill="rgba(255,255,255,.2)"/>'
  },
  {
    cat: 'sky',
    cls: 'ph-g',
    name: '日落时分',
    dim: '2026 · 楼顶',
    meta: '2026 · 楼顶',
    emoji: '🌅',
    ratio: '4/3',
    viewBox: '0 0 400 300',
    svg: '<circle cx="200" cy="200" r="70" fill="rgba(255,255,255,.3)"/>'
  },
  {
    cat: 'night',
    cls: 'ph-a',
    name: '城市脉络',
    dim: '2026 · 高层',
    meta: '2026 · 高层',
    emoji: '🌃',
    ratio: '3/4',
    viewBox: '0 0 300 400',
    svg: '<polyline points="40,300 150,220 260,280" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3"/>'
  },
]
</script>

<template>
  <!-- subhero 部分 -->
  <section class="subhero">
    <div class="wrap">
      <div class="reveal">
        <span class="eyebrow">Gallery</span>
        <h1 class="section-title">留住路上的光</h1>
        <p class="section-sub">抬头时的云，路过时的树影。这里没有技术，只想把想记住的画面收进一册。点击可放大预览。</p>
      </div>
      <div class="filter-row reveal" data-filter-group=".gallery">
        <button class="chip active" data-filter="all">全部</button>
        <button class="chip" data-filter="sky">天空</button>
        <button class="chip" data-filter="street">街角</button>
        <button class="chip" data-filter="nature">自然</button>
        <button class="chip" data-filter="night">夜色</button>
      </div>
    </div>
  </section>
  <!-- 画廊（gallery） 部分 -->
  <section style="padding:20px 0 40px;">
    <div class="wrap">
      <div class="gallery reveal">
        <div v-for="g in GALLERY" :key="g.name" class="g-item" :data-cat="g.cat" :data-cls="g.cls"
             :data-name="g.name" :data-dim="g.dim">
          <Placeholder :variant="g.cls" :ratio="g.ratio" :viewBox="g.viewBox" :svg="g.svg">
            <div class="ph-label">
              <div class="ph-name">{{ g.emoji }}</div>
            </div>
          </Placeholder>
          <div class="g-info">
            <div class="t">{{ g.name }}</div>
            <div class="m">{{ g.meta }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- 灯箱（Lightbox） 部分 -->
  <Lightbox/>
</template>