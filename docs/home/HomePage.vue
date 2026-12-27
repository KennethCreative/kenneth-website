<script setup>
import {withBase} from 'vitepress' // 引入 withBase 函数，用于处理路径
import WorkCard from '../.vitepress/theme/components/WorkCard.vue'
import Typewriter from '../.vitepress/theme/components/Typewriter.vue'
import HeroParticles from '../.vitepress/theme/components/HeroParticles.vue'

const STATS = [
  {n: '12', suffix: '+', label: '开源与实验项目'},
  {n: '30', suffix: '+', label: '技术随笔沉淀'},
  {n: '∞', suffix: '', label: '对折腾的热情'},
]

const FEATURED = [
  {
    id: 'NO.01', cat: 'solo', variant: 'ph-a',
    svg: '<circle cx="330" cy="60" r="90" fill="rgba(255,255,255,.08)"/><circle cx="60" cy="180" r="60" fill="rgba(255,255,255,.06)"/>',
    name: '🛰 Nebula 边缘笔记', title: 'Nebula 边缘笔记',
    desc: '主打「断网也能写」的本地优先笔记应用，用 CRDT 实现多端无冲突同步，冷启动不到一秒。',
    tags: ['Tauri', 'Rust', 'React'], year: '2026', link: '/works/', linkText: '了解',
  },
  {
    id: 'NO.02', cat: 'team', variant: 'ph-c',
    svg: '<rect x="40" y="40" width="320" height="130" rx="12" fill="rgba(255,255,255,.08)"/><polyline points="60,150 140,100 200,120 300,60" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3"/>',
    name: '📡 Atlas 观测平台', title: 'Atlas 微服务观测平台',
    desc: '一站式链路追踪与指标告警平台，日处理百亿级 Span，助力故障定位提速 10 倍。',
    tags: ['K8s', 'OpenTelemetry', 'ClickHouse'], year: '2025', link: '/works/', linkText: '了解',
  },
  {
    id: 'NO.03', cat: 'wip', variant: 'ph-d',
    svg: '<circle cx="120" cy="105" r="55" fill="rgba(255,255,255,.10)"/><circle cx="200" cy="105" r="55" fill="rgba(255,255,255,.14)" fill-opacity=".5"/><circle cx="280" cy="105" r="55" fill="rgba(255,255,255,.10)"/>',
    name: '🔮 Prism 配色实验室', title: 'Prism 配色实验室',
    desc: '面向开发者的无障碍配色工具，实时校验对比度并自动生成符合 WCAG 的色板。',
    tags: ['Vue 3', 'WebGL', 'A11y'], year: '2026', link: '/works/', linkText: '了解',
  },
  {
    id: 'NO.04', cat: 'solo', variant: 'ph-e',
    svg: '<path d="M0 150 Q 100 90 200 140 T 400 110 V210 H0Z" fill="rgba(255,255,255,.10)"/><path d="M0 175 Q 120 130 240 165 T 400 150 V210 H0Z" fill="rgba(255,255,255,.14)"/><circle cx="315" cy="70" r="22" fill="rgba(255,255,255,.30)"/>',
    name: '🌤 Drift 天气台', title: 'Drift 天气台',
    desc: '想一眼看懂未来三小时会不会下雨，于是做了这个分钟级降水与云图的可视化天气台。',
    tags: ['Python', 'FastAPI', 'ECharts'], year: '2024', link: '/works/', linkText: '了解',
  },
]

const WRITINGS = [
  {
    date: '2026.12',
    title: '重构个人站视觉体系：深蓝灰与暖橙的取舍',
    desc: '从配色比例到动效节奏，记录一次面向「电子名片」的视觉重构。',
    href: '#',
    linkText: '阅读原文 ↗'
  },
  {
    date: '2026.11',
    title: '用 CRDT 做本地优先笔记，我踩过的三个坑',
    desc: '冲突合并、离线队列与冷启动优化，从 Nebula 的实践里拆出来。',
    href: '#',
    linkText: '阅读原文 ↗'
  },
  {
    date: '2026.09',
    title: '把重复的日常，交给 Python 自动化',
    desc: '几个真实的小脚本，省下每天二十分钟的机械劳动。',
    href: '#',
    linkText: '阅读原文 ↗'
  },
]

const HOME_NOW_ROWS = [
  {k: '做', v: '重构个人站视觉体系，深蓝灰 + 暖橙'},
  {k: '想', v: '把内容的标签体系理一理，做知识网状索引'},
  {k: '试', v: '用 three.js 给首页加一层会呼吸的粒子'},
]

const HOME_TAGS = ['Vue', 'VitePress', 'Python', 'Rust', '全栈', '前端', '工具链', '性能', '设计', '开源', 'three.js', '摄影']
</script>

<template>
  <!-- hero 部分 -->
  <section class="hero">
    <!-- hero 粒子特效 -->
    <HeroParticles/>
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="hero-badge"><span class="dot"></span>持续构建中 · 接受有意思的合作</span>
        <h1>在代码与创造之间，<br><span class="grad">持续构建</span></h1>
        <Typewriter :phrases="['把想法编译成产品', '把好奇做成日常', '让工具为需要而生', '边写边学，边学边造']"/>
        <p class="hero-lead">我是
          Kenneth，把念头一段段编译成能跑起来的东西。这里记录每一次从零到一的构建，也留下路上看见的光。</p>
        <div class="hero-cta">
          <a class="btn btn-primary" :href="withBase('/works/')">开始探索 →</a>
          <a class="btn btn-ghost" href="https://github.com/kennethcreative" target="_blank">在 GitHub 找到我</a>
          <a class="btn btn-ghost" href="#writings">看看最近写了啥 ↓</a>
        </div>
        <div class="hero-stats">
          <div v-for="s in STATS" :key="s.label">
            <div class="n"><span>{{ s.n }}</span>{{ s.suffix }}</div>
            <div class="l">{{ s.label }}</div>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="ring r2"></div>
        <div class="ring r1"></div>
        <div class="orb">
          <div class="orb-core">
            <div>
              <div class="big">🚀</div>
              <div class="small">Build · Learn · Repeat</div>
            </div>
          </div>
        </div>
        <div class="float-chip c1">
          <span class="ic" style="background:var(--orange-soft);color:var(--orange)">⚡</span>构建 → 部署
        </div>
        <div class="float-chip c2">
          <span class="ic" style="background:#EAF6FF;color:#2A8FD6">☕</span>编译中…
        </div>
      </div>
    </div>
    <div class="hero-scroll"><span class="mouse"></span>Scroll</div>
  </section>

  <!-- 精选作品 部分 -->
  <section class="section" id="works">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Selected Works</span>
        <h2 class="section-title">造点东西</h2>
        <p class="section-sub">从灵感到落地的完整作品，挑几个最能打的放在这儿 —— 少而精，胜过一堆没有上下文的截图。</p>
      </div>
      <div class="work-grid">
        <WorkCard v-for="w in FEATURED" :key="w.id" v-bind="w"/>
      </div>
      <div style="text-align:center;margin-top:44px;" class="reveal">
        <a class="btn btn-line" :href="withBase('/works/')">查看全部作品 →</a>
      </div>
    </div>
  </section>

  <!-- 精选写作 部分 -->
  <section class="section" id="writings" style="padding-top:20px;">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Writing</span>
        <h2 class="section-title">精选写作</h2>
        <p class="section-sub">正文发布在 CSDN 等平台，这里只留下几篇值得再看一次的技术思考，点开即走。</p>
      </div>
      <div class="split">
        <!-- 「最近几篇」面板 -->
        <div class="panel reveal">
          <h3>最近几篇</h3>
          <p class="hint">↗ 均跳转外部平台阅读</p>
          <div class="timeline">
            <div v-for="w in WRITINGS" :key="w.date" class="tl-item">
              <div class="tl-date">{{ w.date }}</div>
              <h4>{{ w.title }}</h4>
              <p>{{ w.desc }}</p>
              <a class="go" :href="w.href">{{ w.linkText }}</a>
            </div>
          </div>
        </div>

        <div class="reveal" style="display:flex;flex-direction:column;gap:20px;">
          <!-- 「我最近在…」卡片 -->
          <div class="now-card">
            <h3><span class="live"></span>我最近在…</h3>
            <div v-for="row in HOME_NOW_ROWS" :key="row.k" class="now-row">
              <span class="k">{{ row.k }}</span><span class="v">{{ row.v }}</span>
            </div>
          </div>

          <!-- 「标签云」面板 -->
          <div class="panel" style="flex:1;">
            <h3>标签云</h3>
            <p class="hint">顺手记下的关键词</p>
            <div class="tagcloud">
              <a v-for="tag in HOME_TAGS" :key="tag" href="#">{{ tag }}</a>
            </div>

          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA 部分 -->
  <section class="section cta" style="padding-top:20px;">
    <div class="wrap">
      <div class="cta-inner reveal">
        <div>
          <h2>一起折腾点有意思的？</h2>
          <p>喜欢有想法的人和团队，欢迎聊聊任何有趣的技术与点子。</p>
        </div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;">
          <a class="btn btn-primary" href="mailto:2772645119@qq.com">联系我 →</a>
          <a class="btn btn-ghost" :href="withBase('/works/')">先看看作品</a>
        </div>
      </div>
    </div>
  </section>
</template>