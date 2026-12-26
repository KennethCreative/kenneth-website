<template>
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

  <section style="padding:20px 0 40px;">
    <div class="wrap">
      <div class="gallery reveal">
        <div class="g-item" data-cat="sky" data-cls="ph-d" data-name="云隙光" data-dim="2026 · 成都">
          <div class="ph ph-d" style="aspect-ratio:3/4">
            <svg viewBox="0 0 300 400" preserveAspectRatio="none">
              <circle cx="150" cy="130" r="60" fill="rgba(255,255,255,.25)"/>
            </svg>
            <div class="ph-label"><div class="ph-name">☁️</div></div>
          </div>
          <div class="g-info"><div class="t">云隙光</div><div class="m">2026 · 成都</div></div>
        </div>

        <div class="g-item" data-cat="street" data-cls="ph-a" data-name="旧巷" data-dim="2026 · 宽窄巷子">
          <div class="ph ph-a" style="aspect-ratio:4/3">
            <svg viewBox="0 0 400 300" preserveAspectRatio="none">
              <rect x="60" y="90" width="280" height="150" rx="6" fill="rgba(255,255,255,.10)"/>
            </svg>
            <div class="ph-label"><div class="ph-name">🏮</div></div>
          </div>
          <div class="g-info"><div class="t">旧巷</div><div class="m">2026 · 宽窄巷子</div></div>
        </div>

        <div class="g-item" data-cat="nature" data-cls="ph-e" data-name="树影" data-dim="2026 · 公园">
          <div class="ph ph-e" style="aspect-ratio:1/1">
            <svg viewBox="0 0 300 300" preserveAspectRatio="none">
              <polygon points="150,80 210,190 90,190" fill="rgba(255,255,255,.18)"/>
            </svg>
            <div class="ph-label"><div class="ph-name">🌿</div></div>
          </div>
          <div class="g-info"><div class="t">树影</div><div class="m">2026 · 人民公园</div></div>
        </div>

        <div class="g-item" data-cat="night" data-cls="ph-c" data-name="夜的蓝" data-dim="2026 · 锦江">
          <div class="ph ph-c" style="aspect-ratio:3/4">
            <svg viewBox="0 0 300 400" preserveAspectRatio="none">
              <circle cx="220" cy="80" r="30" fill="rgba(255,255,255,.5)"/>
            </svg>
            <div class="ph-label"><div class="ph-name">🌙</div></div>
          </div>
          <div class="g-info"><div class="t">夜的蓝</div><div class="m">2026 · 锦江边</div></div>
        </div>

        <div class="g-item" data-cat="street" data-cls="ph-b" data-name="暖色黄昏" data-dim="2026 · 街口">
          <div class="ph ph-b" style="aspect-ratio:4/3">
            <svg viewBox="0 0 400 300" preserveAspectRatio="none">
              <rect x="40" y="180" width="320" height="60" rx="4" fill="rgba(255,255,255,.15)"/>
            </svg>
            <div class="ph-label"><div class="ph-name">🌇</div></div>
          </div>
          <div class="g-info"><div class="t">暖色黄昏</div><div class="m">2026 · 街口</div></div>
        </div>

        <div class="g-item" data-cat="nature" data-cls="ph-f" data-name="花" data-dim="2026 · 阳台">
          <div class="ph ph-f" style="aspect-ratio:1/1">
            <svg viewBox="0 0 300 300" preserveAspectRatio="none">
              <circle cx="150" cy="150" r="55" fill="rgba(255,255,255,.2)"/>
            </svg>
            <div class="ph-label"><div class="ph-name">🌸</div></div>
          </div>
          <div class="g-info"><div class="t">花</div><div class="m">2026 · 阳台</div></div>
        </div>

        <div class="g-item" data-cat="sky" data-cls="ph-g" data-name="日落时分" data-dim="2026 · 楼顶">
          <div class="ph ph-g" style="aspect-ratio:4/3">
            <svg viewBox="0 0 400 300" preserveAspectRatio="none">
              <circle cx="200" cy="200" r="70" fill="rgba(255,255,255,.3)"/>
            </svg>
            <div class="ph-label"><div class="ph-name">🌅</div></div>
          </div>
          <div class="g-info"><div class="t">日落时分</div><div class="m">2026 · 楼顶</div></div>
        </div>

        <div class="g-item" data-cat="night" data-cls="ph-a" data-name="城市脉络" data-dim="2026 · 高层">
          <div class="ph ph-a" style="aspect-ratio:3/4">
            <svg viewBox="0 0 300 400" preserveAspectRatio="none">
              <polyline points="40,300 150,220 260,280" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="3"/>
            </svg>
            <div class="ph-label"><div class="ph-name">🌃</div></div>
          </div>
          <div class="g-info"><div class="t">城市脉络</div><div class="m">2026 · 高层</div></div>
        </div>
      </div>
    </div>
  </section>

  <div class="lightbox">
    <button class="lb-close">×</button>
    <div class="lb-ph ph ph-a"></div>
  </div>
</template>