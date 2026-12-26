<template>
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

  <section style="padding:30px 0 40px;">
    <div class="wrap">
      <div class="work-grid">
        <article class="work-card reveal" data-cat="solo">
          <div class="ph ph-a">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <circle cx="330" cy="60" r="90" fill="rgba(255,255,255,.08)"/>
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
            <div class="tags"><span class="tag">Tauri</span><span class="tag">Rust</span><span
                class="tag">React</span><span class="tag">CRDT</span></div>
            <div class="work-foot"><span class="yr">2026 · 桌面 / 移动</span><a class="link-arrow" href="#">项目详情
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>

        <article class="work-card reveal" data-cat="team">
          <div class="ph ph-c">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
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
            <div class="tags"><span class="tag">K8s</span><span class="tag">OpenTelemetry</span><span class="tag">ClickHouse</span><span
                class="tag">Golang</span></div>
            <div class="work-foot"><span class="yr">2025 · Web</span><a class="link-arrow" href="#">项目详情
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>

        <article class="work-card reveal" data-cat="wip">
          <div class="ph ph-d">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <circle cx="120" cy="105" r="55" fill="rgba(255,255,255,.10)"/>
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
            <div class="work-foot"><span class="yr">2026 · Web</span><a class="link-arrow" href="#">项目详情
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>

        <article class="work-card reveal" data-cat="solo">
          <div class="ph ph-e">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <rect x="70" y="70" width="260" height="70" rx="10" fill="rgba(255,255,255,.10)"/>
              <circle cx="110" cy="105" r="16" fill="rgba(255,255,255,.4)"/>
            </svg>
            <div class="ph-label">
              <div class="ph-tag">Cover</div>
              <div class="ph-name">🎛 Drift 终端仪表盘</div>
            </div>
          </div>
          <div class="work-body">
            <div class="work-top"><span class="work-id">NO.04</span><span class="badge solo">个人作品</span></div>
            <h3>Drift 终端仪表盘</h3>
            <p>在命令行里看系统、部署与日志的实时面板，一个 tmux 就能搭起你的作战室。</p>
            <div class="tags"><span class="tag">Rust</span><span class="tag">TUI</span><span class="tag">CLI</span>
            </div>
            <div class="work-foot"><span class="yr">2025 · 终端</span><a class="link-arrow" href="#">项目详情
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>

        <article class="work-card reveal" data-cat="team">
          <div class="ph ph-f">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <path d="M0,150 Q100,90 200,130 T400,110" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3"/>
              <path d="M0,180 Q120,120 220,160 T400,150" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="3"/>
            </svg>
            <div class="ph-label">
              <div class="ph-tag">Cover</div>
              <div class="ph-name">🧪 Pulse 实验平台</div>
            </div>
          </div>
          <div class="work-body">
            <div class="work-top"><span class="work-id">NO.05</span><span class="badge team">团队作品</span></div>
            <h3>Pulse A/B 实验平台</h3>
            <p>从分流、埋点到显著性分析的一体化实验平台，让每一次改版都能用数据说话。</p>
            <div class="tags"><span class="tag">Python</span><span class="tag">ClickHouse</span><span
                class="tag">统计</span></div>
            <div class="work-foot"><span class="yr">2025 · Web</span><a class="link-arrow" href="#">项目详情
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>

        <article class="work-card reveal" data-cat="solo">
          <div class="ph ph-g">
            <svg viewBox="0 0 400 210" preserveAspectRatio="none">
              <polygon points="200,60 260,105 200,150 140,105" fill="rgba(255,255,255,.18)"/>
              <circle cx="200" cy="105" r="30" fill="rgba(255,255,255,.28)"/>
            </svg>
            <div class="ph-label">
              <div class="ph-tag">Cover</div>
              <div class="ph-name">🧭 个人知识图谱</div>
            </div>
          </div>
          <div class="work-body">
            <div class="work-top"><span class="work-id">NO.06</span><span class="badge solo">个人作品</span></div>
            <h3>个人知识图谱</h3>
            <p>把散落的笔记连成一张网，用图谱视图找回那些被遗忘的关联与灵感。</p>
            <div class="tags"><span class="tag">TypeScript</span><span class="tag">D3</span><span
                class="tag">图谱</span></div>
            <div class="work-foot"><span class="yr">2024 · Web</span><a class="link-arrow" href="#">项目详情
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6"/>
              </svg>
            </a></div>
          </div>
        </article>
      </div>
    </div>
  </section>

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