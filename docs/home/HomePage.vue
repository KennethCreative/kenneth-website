<script setup>
import {onBeforeUnmount, onMounted} from 'vue'
import {withBase} from 'vitepress' // 引入 withBase 函数，用于处理路径
import WorkCard from '../.vitepress/theme/components/WorkCard.vue'
import Typewriter from '../.vitepress/theme/components/Typewriter.vue'
import HeroParticles from '../.vitepress/theme/components/HeroParticles.vue'
import CodeCard from '../.vitepress/theme/components/CodeCard.vue'

const STATS = [
  {n: '12', suffix: '+', label: '开源与实验项目'},
  {n: '30', suffix: '+', label: '技术随笔沉淀'},
  {n: '∞', suffix: '', label: '对折腾的热情'},
]

const ABOUT = [
  {icon: 'study', label: '学习', line: '成都某大学 · 软件工程', note: '学院奖学金 · 国家励志奖学金'},
  {icon: 'work', label: '工作', line: '成都某科技公司 · Java 全栈', note: '两次大型 MES 项目'},
  {icon: 'persona', label: '性格', line: 'ESTJ · 判断力与执行力在线', note: '喜欢把一件事推进到交付'},
]

const DOINGS = [
  {no: '01', t: '全栈开发', d: '从接口到页面，能自己把一条路打通。'},
  {no: '02', t: 'Vibe Coding', d: '用 AI 把想法快速做成能跑的原型。'},
  {no: '03', t: '需求 → 交付', d: '习惯把一件事从需求推进到上线。'},
]

const FEATURED = [
  {
    id: 'NO.01', cat: 'solo', variant: 'ph-a',
    name: '🛰 Nebula 边缘笔记', title: 'Nebula 边缘笔记',
    desc: '主打「断网也能写」的本地优先笔记应用，用 CRDT 实现多端无冲突同步，冷启动不到一秒。',
    tags: ['Tauri', 'Rust', 'React'], year: '2026', link: '/works/', linkText: '了解',
  },
  {
    id: 'NO.02', cat: 'team', variant: 'ph-c',
    name: '📡 Atlas 观测平台', title: 'Atlas 微服务观测平台',
    desc: '一站式链路追踪与指标告警平台，日处理百亿级 Span，助力故障定位提速 10 倍。',
    tags: ['K8s', 'OpenTelemetry', 'ClickHouse'], year: '2025', link: '/works/', linkText: '了解',
  },
  {
    id: 'NO.03', cat: 'wip', variant: 'ph-d',
    name: '🔮 Prism 配色实验室', title: 'Prism 配色实验室',
    desc: '面向开发者的无障碍配色工具，实时校验对比度并自动生成符合 WCAG 的色板。',
    tags: ['Vue 3', 'WebGL', 'A11y'], year: '2026', link: '/works/', linkText: '了解',
  },
  {
    id: 'NO.04', cat: 'solo', variant: 'ph-e',
    name: '🌤 Drift 天气台', title: 'Drift 天气台',
    desc: '想一眼看懂未来三小时会不会下雨，于是做了这个分钟级降水与云图的可视化天气台。',
    tags: ['Python', 'FastAPI', 'ECharts'], year: '2024', link: '/works/', linkText: '了解',
  },
]

const BEYOND = [
  {icon: 'design', t: '平面设计', d: '把信息排得清楚，也排得好看。'},
  {icon: 'video', t: '视频后期', d: '剪辑、节奏、调色，讲得清一条片子的情绪。'},
  {icon: 'cube', t: '3D 建模', d: '用 Blender 搭一些会动的小场景。'},
]

const TOOLS = [
  {name: 'Figma', icon: 'design'},
  {name: 'Photoshop', icon: 'design'},
  {name: 'Premiere', icon: 'video'},
  {name: 'Blender', icon: 'cube'},
  {name: 'Codex', icon: 'ai'},
  {name: 'Claude', icon: 'ai'},
  {name: 'DeepSeek', icon: 'ai'},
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

// ---- Hero 轻 Parallax：背景比前景慢，位移 ≤ 40px，仅桌面 + 非降级模式启用 ----
let parallaxRaf = 0
let heroBg = null
let parallaxOn = false

function onScroll() {
  if (!parallaxOn || parallaxRaf) return
  parallaxRaf = requestAnimationFrame(() => {
    parallaxRaf = 0
    if (heroBg) {
      const y = Math.min(window.scrollY || 0, 480)
      heroBg.style.transform = `translate3d(0, ${(y * 0.08).toFixed(1)}px, 0)`
    }
  })
}

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const mobile = window.matchMedia('(max-width: 920px)').matches
  parallaxOn = !reduced && !mobile
  if (parallaxOn) {
    heroBg = document.querySelector('.hero-bg')
    window.addEventListener('scroll', onScroll, {passive: true})
    onScroll()
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (parallaxRaf) cancelAnimationFrame(parallaxRaf)
})
</script>

<template>
  <!-- 1 · Hero -->
  <section class="hero">
    <div class="hero-bg"></div>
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
        </div>
        <div class="hero-stats">
          <div v-for="s in STATS" :key="s.label">
            <div class="n"><span>{{ s.n }}</span>{{ s.suffix }}</div>
            <div class="l">{{ s.label }}</div>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="code-glow"></div>
        <CodeCard/>
        <div class="float-chip c1">
          <span class="ic ic-orange">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                 stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon
                points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </span>构建 → 部署
        </div>
        <div class="float-chip c2">
          <span class="ic ic-blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
                 stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20"
                                                                                  y2="19"/></svg>
          </span>编译中…
        </div>
      </div>
    </div>
    <div class="hero-scroll"><span class="mouse"></span>Scroll</div>
  </section>

  <!-- 2 · 认识我 -->
  <section class="section" id="about">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">About me</span>
        <h2 class="section-title">你好，我是 Kenneth</h2>
        <p class="section-sub">全栈开发者 × 技术爱好者，在一家科技公司做 Java 全栈。很多项目始于自己用工具时的一个小别扭。</p>
      </div>
      <div class="about-grid">
        <div v-for="a in ABOUT" :key="a.label" class="about-item reveal">
          <svg v-if="a.icon === 'study'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
               stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
          </svg>
          <svg v-else-if="a.icon === 'work'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
               stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2"/>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
               stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
          </svg>
          <span class="about-label">{{ a.label }}</span>
          <div class="about-line">{{ a.line }}</div>
          <p class="about-note">{{ a.note }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 3 · 我能做什么 -->
  <section class="section" id="do">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">What I do</span>
        <h2 class="section-title">从需求到交付</h2>
        <p class="section-sub">少谈头衔，多讲能做出来什么。</p>
      </div>
      <div class="doing-grid">
        <div v-for="d in DOINGS" :key="d.no" class="doing-item reveal">
          <span class="doing-no">{{ d.no }}</span>
          <h3>{{ d.t }}</h3>
          <p>{{ d.d }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4 · 精选作品 -->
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

  <!-- 5 · 代码之外 -->
  <section class="section" id="beyond">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Beyond code</span>
        <h2 class="section-title">除了写代码，我还</h2>
        <p class="section-sub">写代码之外，会一点设计和剪辑，够用也乐在其中。</p>
      </div>
      <div class="beyond-grid">
        <div v-for="b in BEYOND" :key="b.t" class="beyond-item reveal">
          <svg v-if="b.icon === 'design'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
               stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 19l7-7 3 3-7 7-3-3z"/>
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
            <path d="M2 2l7.586 7.586"/>
            <circle cx="11" cy="11" r="2"/>
          </svg>
          <svg v-else-if="b.icon === 'video'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
               stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="2.18"/>
            <line x1="7" y1="2" x2="7" y2="22"/>
            <line x1="17" y1="2" x2="17" y2="22"/>
            <line x1="2" y1="12" x2="22" y2="12"/>
            <line x1="2" y1="7" x2="7" y2="7"/>
            <line x1="2" y1="17" x2="7" y2="17"/>
            <line x1="17" y1="17" x2="22" y2="17"/>
            <line x1="17" y1="7" x2="22" y2="7"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"
               stroke-linejoin="round">
            <path
                d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
            <line x1="12" y1="22.08" x2="12" y2="12"/>
          </svg>
          <h3>{{ b.t }}</h3>
          <p>{{ b.d }}</p>
        </div>
      </div>

      <div class="tools reveal">
        <h3 class="tools-title">平时会用到的工具</h3>
        <div class="marquee">
          <div class="marquee-track">
            <div class="marquee-group">
              <div v-for="t in TOOLS" :key="t.name" class="tool-chip">
                <svg v-if="t.icon === 'design'" class="tool-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                  <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                  <path d="M2 2l7.586 7.586"/>
                  <circle cx="11" cy="11" r="2"/>
                </svg>
                <svg v-else-if="t.icon === 'video'" class="tool-ic" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="2.18"/>
                  <line x1="7" y1="2" x2="7" y2="22"/>
                  <line x1="17" y1="2" x2="17" y2="22"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <line x1="2" y1="7" x2="7" y2="7"/>
                  <line x1="2" y1="17" x2="7" y2="17"/>
                  <line x1="17" y1="17" x2="22" y2="17"/>
                  <line x1="17" y1="7" x2="22" y2="7"/>
                </svg>
                <svg v-else-if="t.icon === 'cube'" class="tool-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path
                      d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
                <svg v-else class="tool-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                     stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>
                  <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>
                </svg>
                <span class="tool-name">{{ t.name }}</span>
              </div>
            </div>
            <div class="marquee-group" aria-hidden="true">
              <div v-for="t in TOOLS" :key="t.name" class="tool-chip">
                <svg v-if="t.icon === 'design'" class="tool-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 19l7-7 3 3-7 7-3-3z"/>
                  <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
                  <path d="M2 2l7.586 7.586"/>
                  <circle cx="11" cy="11" r="2"/>
                </svg>
                <svg v-else-if="t.icon === 'video'" class="tool-ic" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="2.18"/>
                  <line x1="7" y1="2" x2="7" y2="22"/>
                  <line x1="17" y1="2" x2="17" y2="22"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <line x1="2" y1="7" x2="7" y2="7"/>
                  <line x1="2" y1="17" x2="7" y2="17"/>
                  <line x1="17" y1="17" x2="22" y2="17"/>
                  <line x1="17" y1="7" x2="22" y2="7"/>
                </svg>
                <svg v-else-if="t.icon === 'cube'" class="tool-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path
                      d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                  <line x1="12" y1="22.08" x2="12" y2="12"/>
                </svg>
                <svg v-else class="tool-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                     stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>
                  <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>
                </svg>
                <span class="tool-name">{{ t.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6 · 精选写作 -->
  <section class="section" id="writings">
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

  <!-- 7 · CTA -->
  <section class="section cta">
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