<script setup>
import {withBase} from 'vitepress'
</script>

<template>
  <section class="hero">
    <canvas id="hero-canvas"></canvas>
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="hero-badge"><span class="dot"></span>持续构建中 · 接受有意思的合作</span>
        <h1>在代码与创造之间，<br><span class="grad">持续构建</span></h1>
        <div class="hero-type" data-typewriter="把想法编译成产品|把好奇做成日常|让工具为需要而生|边写边学，边学边造">
          把想法编译成产品
        </div>
        <p class="hero-lead">我是
          Kenneth，把念头一段段编译成能跑起来的东西。这里记录每一次从零到一的构建，也留下路上看见的光。</p>
        <div class="hero-cta">
          <a class="btn btn-primary" :href="withBase('/works/')">开始探索 →</a>
          <a class="btn btn-ghost" href="https://github.com/kennethcreative" target="_blank">在 GitHub 找到我</a>
          <a class="btn btn-ghost" href="#writings">看看最近写了啥 ↓</a>
        </div>
        <div class="hero-stats">
          <div>
            <div class="n"><span>12</span>+</div>
            <div class="l">开源与实验项目</div>
          </div>
          <div>
            <div class="n"><span>30</span>+</div>
            <div class="l">技术随笔沉淀</div>
          </div>
          <div>
            <div class="n"><span>∞</span></div>
            <div class="l">对折腾的热情</div>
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
        <div class="float-chip c1"><span class="ic" style="background:var(--orange-soft);color:var(--orange)">⚡</span>构建
          → 部署
        </div>
        <div class="float-chip c2"><span class="ic" style="background:#EAF6FF;color:#2A8FD6">☕</span>编译中…</div>
      </div>
    </div>
    <div class="hero-scroll"><span class="mouse"></span>Scroll</div>
  </section>

  <section class="section" id="works">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Selected Works</span>
        <h2 class="section-title">造点东西</h2>
        <p class="section-sub">从灵感到落地的完整作品，挑几个最能打的放在这儿 —— 少而精，胜过一堆没有上下文的截图。</p>
      </div>

      <div class="work-grid">
        <article class="work-card reveal">
          <div class="ph ph-a">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <circle cx="330" cy="60" r="90" fill="rgba(255,255,255,.08)"/>
              <circle cx="60" cy="180" r="60" fill="rgba(255,255,255,.06)"/>
            </svg>
            <div class="ph-label">
              <div class="ph-tag">Cover</div>
              <div class="ph-name">🛰 Nebula 边缘笔记</div>
            </div>
          </div>
          <div class="work-body">
            <div class="work-top"><span class="work-id">NO.01</span><span class="badge solo">个人作品</span></div>
            <h3>Nebula 边缘笔记</h3>
            <p>主打「断网也能写」的本地优先笔记应用，用 CRDT 实现多端无冲突同步，冷启动不到一秒。</p>
            <div class="tags"><span class="tag">Tauri</span><span class="tag">Rust</span><span class="tag">React</span>
            </div>
            <div class="work-foot"><span class="yr">2026</span><a class="link-arrow" :href="withBase('/works/')">了解
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>

        <article class="work-card reveal">
          <div class="ph ph-c">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <rect x="40" y="40" width="320" height="130" rx="12" fill="rgba(255,255,255,.08)"/>
              <polyline points="60,150 140,100 200,120 300,60" fill="none" stroke="rgba(255,255,255,.5)"
                        stroke-width="3"/>
            </svg>
            <div class="ph-label">
              <div class="ph-tag">Cover</div>
              <div class="ph-name">📡 Atlas 观测平台</div>
            </div>
          </div>
          <div class="work-body">
            <div class="work-top"><span class="work-id">NO.02</span><span class="badge team">团队作品</span></div>
            <h3>Atlas 微服务观测平台</h3>
            <p>一站式链路追踪与指标告警平台，日处理百亿级 Span，助力故障定位提速 10 倍。</p>
            <div class="tags"><span class="tag">K8s</span><span class="tag">OpenTelemetry</span><span class="tag">ClickHouse</span>
            </div>
            <div class="work-foot"><span class="yr">2025</span><a class="link-arrow" :href="withBase('/works/')">了解
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>

        <article class="work-card reveal">
          <div class="ph ph-d">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <circle cx="120" cy="105" r="55" fill="rgba(255,255,255,.10)"/>
              <circle cx="200" cy="105" r="55" fill="rgba(255,255,255,.14)" fill-opacity=".5"/>
              <circle cx="280" cy="105" r="55" fill="rgba(255,255,255,.10)"/>
            </svg>
            <div class="ph-label">
              <div class="ph-tag">Cover</div>
              <div class="ph-name">🔮 Prism 配色实验室</div>
            </div>
          </div>
          <div class="work-body">
            <div class="work-top"><span class="work-id">NO.03</span><span class="badge wip">进行中</span></div>
            <h3>Prism 配色实验室</h3>
            <p>面向开发者的无障碍配色工具，实时校验对比度并自动生成符合 WCAG 的色板。</p>
            <div class="tags"><span class="tag">Vue 3</span><span class="tag">WebGL</span><span class="tag">A11y</span>
            </div>
            <div class="work-foot"><span class="yr">2026</span><a class="link-arrow" :href="withBase('/works/')">了解
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>

        <!-- 这里为了美观，再添加一张卡片 -->
        <article class="work-card reveal">
          <div class="ph ph-e">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <path d="M0 150 Q 100 90 200 140 T 400 110 V210 H0Z" fill="rgba(255,255,255,.10)"/>
              <path d="M0 175 Q 120 130 240 165 T 400 150 V210 H0Z" fill="rgba(255,255,255,.14)"/>
              <circle cx="315" cy="70" r="22" fill="rgba(255,255,255,.30)"/>
            </svg>
            <div class="ph-label">
              <div class="ph-tag">Cover</div>
              <div class="ph-name">🌤 Drift 天气台</div>
            </div>
          </div>
          <div class="work-body">
            <div class="work-top"><span class="work-id">NO.04</span><span class="badge solo">个人作品</span></div>
            <h3>Drift 天气台</h3>
            <p>想一眼看懂未来三小时会不会下雨，于是做了这个分钟级降水与云图的可视化天气台。</p>
            <div class="tags"><span class="tag">Python</span><span class="tag">FastAPI</span><span
                class="tag">ECharts</span></div>
            <div class="work-foot"><span class="yr">2024</span><a class="link-arrow" :href="withBase('/works/')">了解
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>
      </div>
      <div style="text-align:center;margin-top:44px;" class="reveal"><a class="btn btn-line"
                                                                        :href="withBase('/works/')">查看全部作品
        →</a></div>
    </div>
  </section>

  <section class="section" id="writings" style="padding-top:20px;">
    <div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">Writing</span>
        <h2 class="section-title">精选写作</h2>
        <p class="section-sub">正文发布在 CSDN 等平台，这里只留下几篇值得再看一次的技术思考，点开即走。</p>
      </div>
      <div class="split">
        <div class="panel reveal">
          <h3>最近几篇</h3>
          <p class="hint">↗ 均跳转外部平台阅读</p>
          <div class="timeline">
            <div class="tl-item">
              <div class="tl-date">2026.12</div>
              <h4>重构个人站视觉体系：深蓝灰与暖橙的取舍</h4>
              <p>从配色比例到动效节奏，记录一次面向「电子名片」的视觉重构。</p>
              <a class="go" href="#">阅读原文 ↗</a>
            </div>
            <div class="tl-item">
              <div class="tl-date">2026.11</div>
              <h4>用 CRDT 做本地优先笔记，我踩过的三个坑</h4>
              <p>冲突合并、离线队列与冷启动优化，从 Nebula 的实践里拆出来。</p>
              <a class="go" href="#">阅读原文 ↗</a>
            </div>
            <div class="tl-item">
              <div class="tl-date">2026.09</div>
              <h4>把重复的日常，交给 Python 自动化</h4>
              <p>几个真实的小脚本，省下每天二十分钟的机械劳动。</p>
              <a class="go" href="#">阅读原文 ↗</a>
            </div>
          </div>
        </div>

        <div class="reveal" style="display:flex;flex-direction:column;gap:20px;">
          <div class="now-card">
            <h3><span class="live"></span>我最近在…</h3>
            <div class="now-row"><span class="k">做</span><span class="v">重构个人站视觉体系，深蓝灰 + 暖橙</span></div>
            <div class="now-row"><span class="k">想</span><span class="v">把内容的标签体系理一理，做知识网状索引</span>
            </div>
            <div class="now-row"><span class="k">试</span><span class="v">用 three.js 给首页加一层会呼吸的粒子</span>
            </div>
          </div>
          <div class="panel" style="flex:1;">
            <h3>标签云</h3>
            <p class="hint">顺手记下的关键词</p>
            <div class="tagcloud">
              <a href="#">Vue</a><a href="#">VitePress</a><a href="#">Python</a><a href="#">Rust</a>
              <a href="#">全栈</a><a href="#">前端</a><a href="#">工具链</a><a href="#">性能</a>
              <a href="#">设计</a><a href="#">开源</a><a href="#">three.js</a><a href="#">摄影</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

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