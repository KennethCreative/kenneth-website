<script setup lang="ts">
import Placeholder from '../.vitepress/theme/components/Placeholder.vue'
import Lightbox from '../.vitepress/theme/components/Lightbox.vue'
import {withBase} from "vitepress";

interface GalleryItem {
  cat: string
  cls: string
  name: string
  meta: string
  src: string
}

const GALLERY: GalleryItem[] = [
  {
    cat: 'sky', cls: 'ph-a', name: '云隙光', meta: '2026 · 成都',
    src: withBase('/gallery/photos/001-云隙光.jpg'),
  },
  {
    cat: 'street', cls: 'ph-b', name: '旧巷', meta: '2026 · 宽窄巷子',
    src: withBase('/gallery/photos/002-旧巷.jpg'),
  },
  {
    cat: 'nature', cls: 'ph-c', name: '树影', meta: '2026 · 人民公园',
    src: withBase('/gallery/photos/003-树影.jpg'),
  },
  {
    cat: 'night', cls: 'ph-d', name: '夜的蓝', meta: '2026 · 锦江边',
    src: withBase('/gallery/photos/004-夜的蓝.jpg'),
  },
  {
    cat: 'street', cls: 'ph-e', name: '暖色黄昏', meta: '2026 · 街口',
    src: withBase('/gallery/photos/005-暖色黄昏.jpg'),
  },
  {
    cat: 'nature', cls: 'ph-f', name: '花', meta: '2026 · 阳台',
    src: withBase('/gallery/photos/006-花.jpg'),
  },
  {
    cat: 'sky', cls: 'ph-g', name: '日落时分', meta: '2026 · 楼顶',
    src: withBase('/gallery/photos/007-日落时分.jpg'),
  },
  {
    cat: 'nature', cls: 'ph-j', name: '白色的晨雾', meta: '2026 · 森林',
    src: withBase('/gallery/photos/010-白色的晨雾.jpg'),
  },
  {
    cat: 'night', cls: 'ph-h', name: '城市脉络', meta: '2026 · 高层',
    src: withBase('/gallery/photos/008-城市脉络.jpg'),
  },
  {
    cat: 'street', cls: 'ph-i', name: '绿色围栏', meta: '2026 · 小区',
    src: withBase('/gallery/photos/009-绿色围栏.jpg'),
  },

  {
    cat: 'nature', cls: 'ph-l', name: '睡莲', meta: '2026 · 池塘',
    src: withBase('/gallery/photos/012-睡莲.jpg'),
  },
  {
    cat: 'nature', cls: 'ph-k', name: '溪谷', meta: '2026 · 野外',
    src: withBase('/gallery/photos/011-溪谷.jpg'),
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
        <div v-for="g in GALLERY" :key="g.name" class="g-item" :data-cat="g.cat"
             :data-name="g.name" :data-dim="g.meta" :data-src="g.src">
          <Placeholder class="reveal" :variant="g.cls">
            <img :src="g.src" :alt="g.name" loading="lazy">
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