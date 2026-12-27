<script setup lang="ts">
import {withBase} from 'vitepress'

interface TimelineItem {
  cat: string
  date: string
  title: string
  desc: string
  href: string
  linkText: string
  base?: boolean
}

const TIMELINE: TimelineItem[] = [
  {
    cat: 'proj',
    date: '2026.12',
    title: '重构个人站的视觉体系：深蓝灰与暖橙',
    desc: '一次面向「电子名片」的视觉重构，从配色比例聊到动效节奏。',
    href: '#',
    linkText: '阅读原文 ↗'
  },
  {
    cat: 'proj',
    date: '2026.11',
    title: '用 CRDT 做本地优先笔记的三个坑',
    desc: '冲突合并、离线队列与冷启动优化，从 Nebula 的实践里拆出来。',
    href: '#',
    linkText: '阅读原文 ↗'
  },
  {
    cat: 'life',
    date: '2026.10',
    title: '把通勤路上的光拍了下来',
    desc: '连着两周早起，才发现同一条街在清晨和黄昏完全是两张脸。',
    href: '/gallery/',
    linkText: '看看影集 →',
    base: true
  },
  {
    cat: 'note',
    date: '2026.09',
    title: '把重复的日常，交给 Python 自动化',
    desc: '几个真实的小脚本，每天帮我省下二十分钟的机械劳动。',
    href: '#',
    linkText: '阅读原文 ↗'
  },
  {
    cat: 'note',
    date: '2026.08',
    title: '为什么我还在用命令行写完大部分代码',
    desc: '不是为了显摆，而是它让我的注意力留在问题本身。',
    href: '#',
    linkText: '阅读原文 ↗'
  },
  {
    cat: 'life',
    date: '2026.06',
    title: '关于慢下来的一些想法',
    desc: '项目做多了才明白，留白和迭代同样重要。',
    href: '#',
    linkText: '阅读原文 ↗'
  },
]

const TAGS = ['设计', 'Python', 'Rust', 'three.js', '摄影', '随笔', '效率', '开源', '命令行', '生活']

const NOW_ROWS = [
  {k: '做', v: '重构个人站视觉体系，深蓝灰 + 暖橙'},
  {k: '想', v: '把碎片的内容做成知识网状索引'},
  {k: '读', v: '《设计中的设计》，重看「留白」这一章'},
  {k: '玩', v: '入睡前用 three.js 调粒子，纯属放松'},
]
</script>

<template>
  <!-- subhero 部分 -->
  <section class="subhero">
    <div class="wrap">
      <div class="reveal">
        <span class="eyebrow">Fragments</span>
        <h1 class="section-title">碎片</h1>
        <p class="section-sub">一些不成体系的想法、几句随笔、几个随手记下的观察。放这儿不是为了日更，只是不想让它们散落在各处。正文多发布在外部平台，↗
          即可跳转阅读。</p>
      </div>
      <div class="filter-row reveal" data-filter-group=".timeline">
        <button class="chip active" data-filter="all">全部</button>
        <button class="chip" data-filter="note">随笔</button>
        <button class="chip" data-filter="proj">项目复盘</button>
        <button class="chip" data-filter="life">生活片段</button>
      </div>
    </div>
  </section>

  <section style="padding:20px 0 40px;">
    <div class="wrap">
      <div class="split">
        <!-- 时间线 面板 -->
        <div class="panel reveal">
          <h3>时间线</h3>
          <p class="hint">按时间倒序 · ↗ 跳转外部原文</p>
          <div class="timeline">
            <div v-for="t in TIMELINE" :key="t.date" class="tl-item" :data-cat="t.cat">
              <div class="tl-date">{{ t.date }}</div>
              <h4>{{ t.title }}</h4>
              <p>{{ t.desc }}</p>
              <a class="go" :href="t.base ? withBase(t.href) : t.href">{{ t.linkText }}</a>
            </div>
          </div>
        </div>

        <div class="reveal" style="display:flex;flex-direction:column;gap:20px;">
          <!-- 「我最近在…」 卡片 -->
          <div class="now-card">
            <h3><span class="live"></span>我最近在…</h3>
            <div v-for="row in NOW_ROWS" :key="row.k" class="now-row">
              <span class="k">{{ row.k }}</span><span class="v">{{ row.v }}</span>
            </div>
          </div>
          <!-- 「标签云」 面板 -->
          <div class="panel" style="flex:1;">
            <h3>标签云</h3>
            <p class="hint">这些碎片串起来的关键词</p>
            <div class="tagcloud">
              <a v-for="tag in TAGS" :key="tag" href="#">{{ tag }}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>