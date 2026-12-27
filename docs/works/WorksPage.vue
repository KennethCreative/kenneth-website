<script setup lang="ts">
import WorkCard from '../.vitepress/theme/components/WorkCard.vue'

interface Work {
  id: string
  cat: 'solo' | 'team' | 'wip'
  variant: string
  name: string
  title: string
  desc: string
  tags: string[]
  year: string
  link: string
  linkText: string
}

const WORKS: Work[] = [
  {
    id: 'NO.01', cat: 'solo', variant: 'ph-a',
    name: '🛰 Nebula 边缘笔记', title: 'Nebula 边缘笔记',
    desc: '主打「断网也能写」的本地优先笔记应用，用 CRDT 实现多端无冲突同步，冷启动不到一秒。',
    tags: ['Tauri', 'Rust', 'React', 'CRDT'], year: '2026 · 桌面 / 移动',
    link: '/works/details/nebula-edge-notes', linkText: '项目详情',
  },
  {
    id: 'NO.02', cat: 'team', variant: 'ph-c',
    name: '📡 Atlas 观测平台', title: 'Atlas 微服务观测平台',
    desc: '一站式链路追踪与指标告警平台，日处理百亿级 Span，助力故障定位提速 10 倍。',
    tags: ['K8s', 'OpenTelemetry', 'ClickHouse', 'Golang'], year: '2025 · Web',
    link: '/works/details/atlas-observability', linkText: '项目详情',
  },
  {
    id: 'NO.03', cat: 'wip', variant: 'ph-d',
    name: '🔮 Prism 配色实验室', title: 'Prism 配色实验室',
    desc: '面向开发者的无障碍配色工具，实时校验对比度并自动生成符合 WCAG 的色板。',
    tags: ['Vue 3', 'WebGL', 'A11y'], year: '2026 · Web',
    link: '/works/details/prism-contrast-lab', linkText: '项目详情',
  },
  {
    id: 'NO.04', cat: 'solo', variant: 'ph-e',
    name: '🎛 Drift 终端仪表盘', title: 'Drift 终端仪表盘',
    desc: '在命令行里看系统、部署与日志的实时面板，一个 tmux 就能搭起你的作战室。',
    tags: ['Rust', 'TUI', 'CLI'], year: '2025 · 终端',
    link: '/works/details/drift-terminal-dashboard', linkText: '项目详情',
  },
  {
    id: 'NO.05', cat: 'team', variant: 'ph-f',
    name: '🧪 Pulse 实验平台', title: 'Pulse A/B 实验平台',
    desc: '从分流、埋点到显著性分析的一体化实验平台，让每一次改版都能用数据说话。',
    tags: ['Python', 'ClickHouse', '统计'], year: '2025 · Web',
    link: '/works/details/pulse-ab-testing', linkText: '项目详情',
  },
  {
    id: 'NO.06', cat: 'solo', variant: 'ph-g',
    name: '🧭 个人知识图谱', title: '个人知识图谱',
    desc: '把散落的笔记连成一张网，用图谱视图找回那些被遗忘的关联与灵感。',
    tags: ['TypeScript', 'D3', '图谱'], year: '2024 · Web',
    link: '/works/details/personal-knowledge-graph', linkText: '项目详情',
  },
]
</script>

<template>
  <!-- subhero 部分 -->
  <section class="subhero">
    <div class="wrap">
      <div class="reveal">
        <span class="eyebrow">Portfolio</span>
        <h1 class="section-title">造点东西</h1>
        <p class="section-sub">每一个项目，都从一个具体的「我需要」开始。这里是它们长成的样子 ——
          有完成的，也有还在生长的。</p>
      </div>
      <div class="filter-row reveal" data-filter-group=".work-grid">
        <button class="chip active" data-filter="all">全部</button>
        <button class="chip" data-filter="solo">个人作品</button>
        <button class="chip" data-filter="team">团队作品</button>
        <button class="chip" data-filter="wip">进行中</button>
      </div>
    </div>
  </section>

  <!-- 作品网格 部分 -->
  <section style="padding:30px 0 40px;">
    <div class="wrap">
      <div class="work-grid">
        <WorkCard v-for="w in WORKS" :key="w.id" v-bind="w"/>
      </div>
    </div>
  </section>

  <!-- CTA 部分 -->
  <section class="section cta" style="padding-top:20px;">
    <div class="wrap">
      <div class="cta-inner reveal">
        <div>
          <h2>还有更多在生长</h2>
          <p>这里只放了最能代表我的几个，完整清单在 GitHub 上持续更新。</p>
        </div>
        <a class="btn btn-primary" href="https://github.com/kennethcreative" target="_blank">去 GitHub 看看 →</a>
      </div>
    </div>
  </section>
</template>