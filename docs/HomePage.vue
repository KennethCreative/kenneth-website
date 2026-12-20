<script setup>
import {onMounted, onBeforeUnmount, ref} from 'vue'
import {withBase} from 'vitepress'

const rootEl = ref(null)

/* ===== 打字机轮动短标语 ===== */
const phrases = [
  '把想法编译成产品',
  '边写边学，边学边造',
  '热爱一切能跑起来的东西',
  '在构建中理解世界',
]
const typed = ref('')
let typeTimer = null
let pi = 0
let ci = 0
let deleting = false

/**
 * 打字机轮动短标语
 */
function tick() {
  const current = phrases[pi]
  ci += deleting ? -1 : 1
  typed.value = current.slice(0, ci)
  let delay = deleting ? 45 : 90
  if (!deleting && ci === current.length) {
    delay = 1600
    deleting = true
  } else if (deleting && ci === 0) {
    deleting = false
    pi = (pi + 1) % phrases.length
    delay = 350
  }
  typeTimer = setTimeout(tick, delay)
}

/* ===== 首屏数据 ===== */
const stats = [
  {num: '12+', label: '开源与实验项目'},
  {num: '30+', label: '技术笔记沉淀'},
  {num: '∞', label: '对折腾的热情'},
]

/* ===== 精选作品 ===== */
const works = [
  {
    title: 'Nebula 边缘笔记',
    desc: '一款主打「断网也能写」的本地优先笔记应用，用 CRDT 实现多端无冲突同步，冷启动不到一秒。',
    tags: ['Tauri', 'Rust', 'React'],
    source: '个人作品',
    glyph: '🛰',
  },
  {
    title: 'Atlas 微服务观测平台',
    desc: '一站式链路追踪与指标告警平台，日处理百亿级 Span，助力故障定位提速 10 倍。',
    tags: ['Kubernetes', 'OpenTelemetry', 'ClickHouse'],
    source: '团队作品',
    glyph: '📡',
  },
  {
    title: 'Prism 配色实验室',
    desc: '面向开发者的无障碍配色工具，实时校验对比度并自动生成符合 WCAG 的色板。',
    tags: ['Vue 3', 'WebGL', 'Color Theory'],
    source: '个人作品',
    glyph: '🔮',
  },
]

/* ===== 最新笔记 ===== */
const notes = [
  {
    date: '2026.12',
    title: 'Python 进阶篇',
    desc: '从面向对象到装饰器、生成器与迭代器，把 Python 用得更有章法。',
    tags: ['Python', '进阶'],
    link: '/posts/python/Python 进阶篇',
  },
  {
    date: '2026.11',
    title: 'Python 基础篇',
    desc: '从环境搭建到语法、数据结构与常用模块，打好扎实的 Python 底子。',
    tags: ['Python', '入门'],
    link: '/posts/python/Python 基础篇',
  },
]

/* ===== 侧栏 Now 动态 + 标签云 ===== */
const nows = [
  {icon: '🚧', verb: '做', text: '重构个人站的视觉体系，深蓝灰 + 暖橙'},
  {icon: '💭', verb: '想', text: '把笔记的标签体系理一理，做知识网状索引'},
  {icon: '🔬', verb: '试', text: '用 Python 把重复的日常操作自动化掉'},
]

const tags = [
  {t: 'Vue', big: true},
  {t: 'VitePress'},
  {t: 'Python', big: true},
  {t: '全栈'},
  {t: '前端', big: true},
  {t: '工具链'},
  {t: '性能'},
  {t: '设计'},
  {t: '开源'},
  {t: '笔记'},
]

/* ===== 滚动错开淡入 ===== */
let revealObserver = null

/**
 * 滚动错开淡入
 */
function setupReveal() {
  const root = rootEl.value
  if (!root) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const items = root.querySelectorAll('.reveal')
  if (reduced) {
    items.forEach((el) => el.classList.add('in'))
    return
  }
  revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          const group = el.parentElement
          const siblings = group ? group.querySelectorAll('.reveal') : [el]
          const idx = Math.max([...siblings].indexOf(el), 0)
          el.style.transitionDelay = Math.min(idx, 6) * 80 + 'ms'
          el.classList.add('in')
          revealObserver.unobserve(el)
        })
      },
      {threshold: 0.12},
  )
  items.forEach((el) => revealObserver.observe(el))
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typed.value = phrases[0]
  } else {
    tick()
  }
  setupReveal()
})

onBeforeUnmount(() => {
  if (typeTimer) clearTimeout(typeTimer)
  if (revealObserver) revealObserver.disconnect()
})
</script>

<template>
  <div ref="rootEl" class="home-root">
    <!-- ===== Hero / 首屏 ===== -->
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <span class="badge reveal"><span class="pulse"></span>持续构建中 · 接受有意思的合作</span>
          <h1 class="reveal">在代码与创造之间，<br/><span class="grad">持续构建</span></h1>
          <div class="typewrap reveal">我是 Kenneth，<span class="typed">{{ typed }}</span><span class="cursor"></span>
          </div>
          <p class="hero-desc reveal">
            全栈开发者 · 技术爱好者 · 把想法编译成产品的实践者。这里记录每一次从零到一的构建，也沉淀踩过的坑与想通的事。
          </p>
          <div class="hero-actions reveal">
            <a class="btn btn-brand" :href="withBase('/projects/')">开始探索 →</a>
            <a class="btn btn-alt" href="https://github.com/KennethCreative" target="_blank" rel="noopener">在 GitHub
              找到我</a>
            <a class="btn btn-ghost" :href="withBase('/posts/')">看看最近写了啥 →</a>
          </div>
          <div class="hero-stats reveal">
            <div v-for="s in stats" :key="s.label" class="stat">
              <b>{{ s.num }}</b>
              <span>{{ s.label }}</span>
            </div>
          </div>
        </div>

        <div class="hero-visual reveal">
          <span class="ring"></span>
          <span class="chip c1">构建 <b>→</b> 部署</span>
          <span class="chip c2">☕ 编译中…</span>
          <img :src="withBase('/hero-illustration.png')" alt="几何风格的构建主题插画"/>
        </div>
      </div>
    </section>

    <!-- ===== 精选作品 ===== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-head reveal">
          <span class="idx">01</span>
          <h2>造点东西</h2>
          <span class="line"></span>
          <a class="more" :href="withBase('/projects/')">查看全部作品 →</a>
        </div>
        <p class="sec-sub reveal">从灵感到落地的完整作品，挑几个最能打的放在这儿 —— 少而精，胜过一堆没有上下文的截图。</p>

        <div class="cards">
          <a v-for="w in works" :key="w.title" class="card reveal" :href="withBase('/projects/')">
            <div class="thumb">
              <span class="glyph">{{ w.glyph }}</span>
              <span class="ph">COVER</span>
            </div>
            <div class="body">
              <h3>{{ w.title }}</h3>
              <p>{{ w.desc }}</p>
              <div class="tags">
                <span v-for="t in w.tags" :key="t" class="tag">{{ t }}</span>
              </div>
              <div class="foot">
                <span>{{ w.source }}</span>
                <span class="go">了解 →</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- ===== 最新笔记 + 侧栏 ===== -->
    <section class="sec">
      <div class="wrap">
        <div class="sec-head reveal">
          <span class="idx">02</span>
          <h2>沉淀思考</h2>
          <span class="line"></span>
          <a class="more" :href="withBase('/posts/')">全部笔记 →</a>
        </div>
        <p class="sec-sub reveal">把踩过的坑、想通的事写下来，让经验不止停在脑子里。最近更新 👇</p>

        <div class="notes">
          <div class="note-list">
            <a v-for="n in notes" :key="n.title" class="note reveal" :href="withBase(n.link)">
              <div class="date">{{ n.date }}</div>
              <div class="n-body">
                <h4>{{ n.title }}</h4>
                <p>{{ n.desc }}</p>
                <div class="meta">
                  <span v-for="t in n.tags" :key="t" class="tag">{{ t }}</span>
                </div>
              </div>
            </a>
          </div>

          <aside class="side-card reveal">
            <h4 class="side-title">🛠 我最近在…</h4>
            <div class="now-block">
              <div v-for="n in nows" :key="n.verb" class="row">
                <span class="k">{{ n.icon }}</span>
                <div><b>{{ n.verb }}</b>　{{ n.text }}</div>
              </div>
            </div>
            <h4 class="side-title tag-title">🏷 标签云</h4>
            <div class="tagcloud">
              <span v-for="tag in tags" :key="tag.t" class="t" :class="{ big: tag.big }">{{ tag.t }}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- ===== CTA ===== -->
    <section class="sec">
      <div class="wrap">
        <div class="cta reveal">
          <h2>一起折腾点有意思的？</h2>
          <p>喜欢有想法的人和团队，欢迎聊聊任何有趣的技术与点子。</p>
          <div class="btns">
            <a class="btn btn-w" :href="withBase('/about/')">联系我 →</a>
            <a class="btn btn-o" :href="withBase('/projects/')">先看看作品</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ===== 基础 ===== */
.home-root {
  font-family: var(--vp-font-family-base), serif;
  color: var(--vp-c-text-1);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}

.home-root a {
  text-decoration: none;
  color: inherit;
}

.wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
}

/* ===== Hero ===== */
.hero {
  padding: 56px 0 64px;
  position: relative;
  overflow: hidden;
  background: radial-gradient(ellipse 70% 45% at 50% -5%, rgba(255, 122, 69, 0.12), transparent 70%),
  linear-gradient(180deg, rgba(43, 54, 72, 0.04), transparent 35%);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 48px;
  align-items: center;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  align-self: flex-start;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 500;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  border: 1px solid color-mix(in srgb, var(--vp-c-brand-1) 22%, transparent);
}

.badge .pulse {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3bb273;
  box-shadow: 0 0 0 0 rgba(59, 178, 115, 0.5);
  animation: pulse 2.2s infinite;
}

.hero h1 {
  font-size: clamp(34px, 4.6vw, 52px);
  line-height: 1.14;
  margin: 18px 0 0;
  letter-spacing: -0.5px;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.hero h1 .grad {
  background: linear-gradient(120deg, var(--vp-c-text-1) 10%, var(--vp-c-brand-1) 120%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.typewrap {
  margin-top: 16px;
  min-height: 30px;
  display: flex;
  align-items: center;
  font-size: clamp(15px, 1.6vw, 18px);
  color: var(--vp-c-text-2);
  font-weight: 500;
}

.typewrap .typed {
  font-family: var(--vp-font-family-mono), serif;
  color: var(--vp-c-brand-1);
}

.cursor {
  display: inline-block;
  width: 2px;
  height: 19px;
  background: var(--vp-c-brand-1);
  margin-left: 3px;
  animation: blink 1s steps(1) infinite;
}

.hero-desc {
  margin: 16px 0 0;
  color: var(--vp-c-text-2);
  font-size: 15.5px;
  line-height: 1.8;
  max-width: 460px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 44px;
  padding: 0 20px;
  border-radius: 11px;
  font-size: 14.5px;
  font-weight: 600;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.25s cubic-bezier(0.22, 0.61, 0.36, 1);
}

.home-root .btn-brand {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
}

/* 浅色模式 - 主要按钮 */
.btn-brand:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(43, 54, 72, 0.14);
}

/* 深色模式 - 主要按钮 */
html.dark .home-root .btn-brand {
  background: #ff8a5b;
}

html.dark .home-root .btn-brand:hover {
  box-shadow: 0 8px 20px rgba(255, 138, 91, 0.35);
}

.home-root .btn-alt {
  background: var(--vp-card-bg);
  color: var(--vp-c-text-1);
  border-color: var(--vp-c-divider);
}

.btn-alt:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.home-root .btn-ghost {
  background: transparent;
  color: var(--vp-c-text-2);
  padding: 0 12px;
}

.btn-ghost:hover {
  color: var(--vp-c-brand-1);
  gap: 11px;
}

.hero-stats {
  display: flex;
  gap: 30px;
  margin-top: 36px;
  padding-top: 26px;
  border-top: 1px dashed var(--vp-c-divider);
}

.stat b {
  display: block;
  font-size: 22px;
  font-weight: 800;
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono), serif;
  letter-spacing: -0.5px;
}

.stat span {
  font-size: 12.5px;
  color: var(--vp-c-text-2);
}

.hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-visual .ring {
  position: absolute;
  width: min(420px, 92%);
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1.5px dashed var(--vp-c-divider);
  animation: spin 40s linear infinite;
}

.hero-visual img {
  width: 100%;
  max-width: 400px;
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 20px 40px rgba(43, 54, 72, 0.12));
  animation: float 6s ease-in-out infinite;
}

.hero-visual .chip {
  position: absolute;
  z-index: 2;
  background: var(--vp-card-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  padding: 7px 11px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  box-shadow: 0 2px 10px rgba(43, 54, 72, 0.05);
  display: flex;
  align-items: center;
  gap: 6px;
}

.hero-visual .chip b {
  color: var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono), serif;
}

.chip.c1 {
  top: 6%;
  right: 2%;
  animation: float 5s ease-in-out infinite 0.5s;
}

.chip.c2 {
  bottom: 10%;
  left: 0;
  animation: float 5.5s ease-in-out infinite 1s;
}

/* ===== 通用区块 ===== */
.sec {
  padding: 40px 0;
}

.sec-head {
  display: flex;
  align-items: flex-end;
  gap: 14px;
  margin-bottom: 8px;
}

.sec-head .idx {
  font-family: var(--vp-font-family-mono), serif;
  font-size: 13px;
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.sec-head h2 {
  font-size: clamp(22px, 2.6vw, 28px);
  margin: 0;
  letter-spacing: -0.3px;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.sec-head .line {
  flex: 1;
  height: 1px;
  background: var(--vp-c-divider);
  margin-bottom: 8px;
}

.sec-head .more {
  font-size: 13.5px;
  color: var(--vp-c-text-2);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  transition: gap 0.2s, color 0.2s;
}

.sec-head .more:hover {
  color: var(--vp-c-brand-1);
  gap: 9px;
}

.sec-sub {
  color: var(--vp-c-text-2);
  font-size: 14.5px;
  line-height: 1.8;
  margin: 0 0 30px;
}

/* ===== 精选作品 ===== */
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.card {
  background: var(--vp-card-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.3s cubic-bezier(0.22, 0.61, 0.36, 1), box-shadow 0.3s, border-color 0.3s;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 50px rgba(43, 54, 72, 0.14);
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 35%, var(--vp-c-divider));
}

.card .thumb {
  height: 148px;
  background: var(--vp-c-bg-soft);
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.card .thumb::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 120% at 80% 0%, color-mix(in srgb, var(--vp-c-brand-1) 12%, transparent), transparent 60%);
}

.card .thumb .ph {
  font-family: var(--vp-font-family-mono), serif;
  font-size: 12px;
  color: var(--vp-c-text-2);
  letter-spacing: 1px;
}

.card .thumb .glyph {
  font-size: 40px;
  opacity: 0.6;
}

.card .body {
  padding: 18px 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.card .body h3 {
  margin: 0;
  font-size: 16.5px;
  font-weight: 700;
  letter-spacing: -0.2px;
  color: var(--vp-c-text-1);
}

.card .body p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  font-size: 11.5px;
  line-height: 1;
  padding: 4px 9px;
  border-radius: 6px;
  font-family: var(--vp-font-family-mono), serif;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 500;
}

.card .foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--vp-c-text-2);
  padding-top: 12px;
  border-top: 1px dashed var(--vp-c-divider);
}

.card .foot .go {
  color: var(--vp-c-brand-1);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: transform 0.3s;
}

.card:hover .foot .go {
  transform: translateX(4px);
}

/* ===== 最新笔记 ===== */
.notes {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 22px;
  align-items: start;
}

.note-list {
  display: flex;
  flex-direction: column;
}

.note {
  display: flex;
  gap: 16px;
  padding: 18px 14px;
  border-radius: 10px;
  border-bottom: 1px solid var(--vp-c-divider);
  transition: background 0.2s;
}

.note:last-child {
  border-bottom: none;
}

.note:hover {
  background: var(--vp-c-brand-soft);
}

.note .date {
  font-family: var(--vp-font-family-mono), serif;
  font-size: 12px;
  color: var(--vp-c-text-2);
  min-width: 62px;
  padding-top: 3px;
}

.note .n-body h4 {
  margin: 0 0 5px;
  font-size: 15px;
  font-weight: 650;
  color: var(--vp-c-text-1);
  transition: transform 0.2s, color 0.2s;
}

.note:hover .n-body h4 {
  color: var(--vp-c-brand-1);
  transform: translateX(4px);
}

.note .n-body p {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.note .n-body .meta {
  margin-top: 8px;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.side-card {
  background: var(--vp-card-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.side-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  display: flex;
  align-items: center;
  gap: 8px;
}

.side-title.tag-title {
  margin-top: 6px;
}

.now-block {
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

.now-block .row {
  display: flex;
  gap: 9px;
  padding: 9px 0;
  border-bottom: 1px dashed var(--vp-c-divider);
}

.now-block .row:last-child {
  border-bottom: none;
}

.now-block .row .k {
  font-size: 16px;
  line-height: 1.5;
}

.now-block .row b {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.tagcloud {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.tagcloud .t {
  font-size: 12px;
  line-height: 1;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  cursor: default;
  transition: all 0.2s cubic-bezier(0.22, 0.61, 0.36, 1);
}

.tagcloud .t:hover {
  background: var(--vp-c-brand-1);
  color: #fff;
  transform: translateY(-2px);
}

.tagcloud .t.big {
  font-size: 13.5px;
  font-weight: 600;
}

/* ===== CTA ===== */
.cta {
  background: linear-gradient(120deg, #232d3d 0%, #34415a 58%, color-mix(in srgb, #ff7a45 60%, #232d3d) 140%);
  color: #fff;
  border-radius: 20px;
  padding: 40px 36px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(80% 140% at 100% 0%, rgba(255, 255, 255, 0.12), transparent 60%);
}

.cta h2 {
  margin: 0 0 10px;
  font-size: clamp(21px, 2.6vw, 26px);
  font-weight: 800;
  position: relative;
  color: #fff;
}

.cta p {
  margin: 0 0 22px;
  opacity: 0.85;
  font-size: 14.5px;
  position: relative;
}

.cta .btns {
  display: flex;
  gap: 12px;
  justify-content: center;
  position: relative;
  flex-wrap: wrap;
}

.cta .btn-w {
  background: #fff;
  color: #232d3d;
}

.cta .btn-w:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
}

.cta .btn-o {
  background: transparent;
  color: #fff;
  border-color: rgba(255, 255, 255, 0.4);
}

.cta .btn-o:hover {
  border-color: #fff;
}

/* ===== 入场动画 ===== */
.reveal {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity 0.7s cubic-bezier(0.22, 0.61, 0.36, 1), transform 0.7s cubic-bezier(0.22, 0.61, 0.36, 1);
}

.reveal.in {
  opacity: 1;
  transform: none;
}

/* ===== 关键帧 ===== */
@keyframes float {
  50% {
    transform: translateY(-10px);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

@keyframes pulse {
  70% {
    box-shadow: 0 0 0 6px rgba(59, 178, 115, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 178, 115, 0);
  }
}

/* ===== 响应式 ===== */
@media (max-width: 900px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .hero-visual {
    order: -1;
  }

  .hero-visual img {
    max-width: 300px;
  }

  .cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .notes {
    grid-template-columns: 1fr;
  }

  .hero {
    padding: 40px 0 48px;
  }
}

@media (max-width: 640px) {
  .cards {
    grid-template-columns: 1fr;
  }

  .hero-stats {
    gap: 20px;
  }

  .hero-actions .btn {
    flex: 1;
    justify-content: center;
  }

  .sec {
    padding: 28px 0;
  }
}

/* ===== 减弱动效降级 ===== */
@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }

  .hero-visual img,
  .hero-visual .ring,
  .hero-visual .chip,
  .badge .pulse,
  .cursor {
    animation: none !important;
  }
}
</style>