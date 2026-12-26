<script setup>
import {withBase} from 'vitepress'
</script>

<template>
  <section class="subhero">
    <div class="wrap">
      <div class="reveal">
        <span class="eyebrow">About</span>
        <h1 class="section-title">你好，我是 Kenneth</h1>
        <p class="section-sub">一个把想法做成东西的人。写代码，也摄影；相信工具要服务于具体的人。</p>
      </div>
    </div>
  </section>

  <section style="padding:20px 0 40px;">
    <div class="wrap about-cards">
      <!-- 引言格：Bento 网格 -->
      <div class="quote-grid reveal" style="margin-bottom:30px;">
        <!-- 「照片位」卡片-->
        <div class="quote-cell quote-big">
          <div class="ph ph-c">
            <svg viewBox="0 0 400 500" preserveAspectRatio="none">
              <circle cx="200" cy="250" r="90" fill="rgba(255,244,230,.9)"/>
              <circle cx="200" cy="250" r="110" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/>
            </svg>
            <div class="ph-label">
              <div class="ph-icon" style="font-size:64px">🧑‍💻</div>
              <div class="ph-name">Kenneth</div>
              <div class="ph-tag">照片位 · 预留</div>
            </div>
          </div>
        </div>
        <!-- 无名卡片1 -->
        <div class="b-cell">
          <div class="b-ic">🛠</div>
          <p>从「我需要」，<br>到「我来做」。</p>
          <p>很多项目都始于自己用工具时的一个小别扭，然后决定动手。</p>
        </div>
        <!-- 无名卡片2 -->
        <div class="b-cell">
          <div class="b-ic">✨</div>
          <p>「把好奇做成东西的过程，<b>本身就很好玩</b>。」</p>
          <div class="b-sign">—— 我的作品观</div>
        </div>
        <!-- 「视频位」卡片 -->
        <div class="quote-cell quote-media">
          <div class="ph ph-a">
            <svg viewBox="0 0 400 300" preserveAspectRatio="none">
              <polygon points="0,300 120,180 240,260 400,140 400,300" fill="rgba(255,255,255,.12)"/>
            </svg>
            <div class="ph-label">
              <div class="ph-icon" style="font-size:40px">▶</div>
              <div class="ph-name">一段自我介绍的视频</div>
              <div class="ph-tag">视频位 · 预留</div>
            </div>
          </div>
        </div>
        <!-- 「代码之外」卡片（分割作用） -->
        <div class="b-cell b-wide">
          <div class="b-ic">🌱</div>
          <div>
            <p><b>代码之外</b></p>
            <p>拍照、记录、折腾一切能跑起来的东西。相信认真做出来的小作品，比宏大空话更有力量。</p>
          </div>
        </div>
      </div>

      <!-- 技能 + 数字 -->
      <div class="split">
        <!-- 「技能箱」卡片 -->
        <div class="panel reveal">
          <h3>技能箱</h3>
          <p class="hint">近期用得最多的工具</p>
          <div class="skill-group">
            <div class="t">语言</div>
            <div class="chips">
              <span class="skill">Python</span><span class="skill">TypeScript</span><span class="skill">Java</span><span
                class="skill">Rust</span><span class="skill">SQL</span>
            </div>
          </div>
          <div class="skill-group">
            <div class="t">前端</div>
            <div class="chips">
              <span class="skill">Vue 3</span><span class="skill">VitePress</span><span
                class="skill">Three.js</span><span class="skill">CSS 动效</span>
            </div>
          </div>
          <div class="skill-group">
            <div class="t">工程</div>
            <div class="chips">
              <span class="skill">Git</span><span class="skill">Docker</span><span
                class="skill">GitHub Actions</span><span class="skill">Linux</span>
            </div>
          </div>
        </div>
        <!-- 「数字」卡片 -->
        <div class="stats-band reveal" data-count-root>
          <div class="stat">
            <div class="n"><span data-count="12">0</span><span class="s">+</span></div>
            <div class="t">开源与实验项目</div>
          </div>
          <div class="stat">
            <div class="n"><span data-count="50">0</span><span class="s">+</span></div>
            <div class="t">照片收藏</div>
          </div>
          <div class="stat">
            <div class="n"><span data-count="365">0</span><span class="s">+</span></div>
            <div class="t">持续折腾的天数</div>
          </div>
        </div>
      </div>

      <!-- 最近在听 -->
      <div class="music-wrap reveal">
        <!-- 「最近在听」卡片 -->
        <div class="panel music-player" id="player">
          <div class="music-head">
            <h3>最近在听</h3>
            <p class="hint">写代码时的背景音</p>
          </div>
          <div class="np">
            <div class="cover" id="cover">
              <svg viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="22" fill="rgba(255,255,255,.18)"/>
                <circle cx="40" cy="40" r="7" fill="rgba(255,255,255,.55)"/>
              </svg>
            </div>
            <div class="np-meta">
              <div class="title" id="npTitle">茶花开了</div>
              <div class="artist" id="npArtist">王睿卓</div>
            </div>
            <button class="eq" id="eqBtn" aria-label="播放/暂停"><span></span><span></span><span></span><span></span>
            </button>
          </div>
          <div class="lyrics" id="lyrics">
            <div class="lrc-line">载入歌词…</div>
          </div>
          <div class="bars">
            <div class="time"><span id="cur">0:00</span><span id="dur">0:00</span></div>
            <div class="bar" id="bar">
              <div class="fill" id="fill"></div>
              <div class="knob" id="knob"></div>
            </div>
          </div>
          <div class="controls">
            <button id="prev" aria-label="上一首">
              <svg viewBox="0 0 24 24">
                <path d="M18 6v12l-9-6 9-6ZM7 6h2v12H7Z"/>
              </svg>
            </button>
            <button class="play" id="play" aria-label="播放">
              <svg id="playIcon" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7L8 5Z"/>
              </svg>
            </button>
            <button id="next" aria-label="下一首">
              <svg viewBox="0 0 24 24">
                <path d="M6 6l9 6-9 6V6ZM15 6h2v12h-2Z"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- 「歌单」卡片 -->
        <div class="panel reveal">
          <h3>歌单</h3>
          <p class="hint">点一首开始播放</p>
          <ul class="track-list" id="trackList">
            <li class="track active" data-i="0">
              <span class="no">01</span>
              <span class="meta"><span class="n">茶花开了</span><span class="a">王睿卓</span></span>
              <span class="t">3:42</span>
            </li>
<!--            <li class="track active" data-i="1">-->
<!--              <span class="no">02</span>-->
<!--              <span class="meta"><span class="n">鸳鸯戏</span><span class="a">邓寓君(等什么君)</span></span>-->
<!--              <span class="t">3:33</span>-->
<!--            </li>-->
          </ul>
          <p class="music-tip">再加点歌，只要在 <span class="kbd">docs/public/music/</span> 里放同名的 <span class="kbd">.mp3</span>
            与 <span class="kbd">.lrc</span>，再在脚本顶部歌单里加一条即可。</p>
        </div>
      </div>

      <!-- 社交与生活 -->
      <div class="split" style="margin-top:30px;">
        <!-- 「找到我」卡片 -->
        <div class="panel reveal">
          <h3>找到我</h3>
          <p class="hint">欢迎聊技术、合作或纯交友</p>
          <ul class="social-list">
            <li><span class="ico">💬</span>微信<span style="color:var(--ink)">19113276204</span></li>
            <li><span class="ico">✉️</span>邮箱<a href="mailto:2772645119@qq.com">2772645119@qq.com</a></li>
            <li><span class="ico">🐙</span>GitHub<a href="https://github.com/kennethcreative" target="_blank">kennethcreative</a>
            </li>
          </ul>
        </div>
        <!-- 「生活气」卡片 -->
        <div class="panel reveal">
          <h3>生活气</h3>
          <p class="hint">工作之外的一些坐标</p>
          <div class="chips">
            <span class="skill">📷 摄影</span><span class="skill">🎧 城市民谣</span><span class="skill">☕ 咖啡</span><span
              class="skill">🎮 独立游戏</span><span class="skill">🏃 夜跑</span>
          </div>
          <p style="margin-top:18px;font-size:14px;color:var(--ink-2);">
            最近在读《设计中的设计》，喜欢的颜色是深蓝灰与暖橙。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 联系我卡片（Contact to Action） -->
  <section class="cta">
    <div class="wrap">
      <div class="cta-box reveal">
        <h2>一起折腾点有意思的？</h2>
        <p>喜欢有想法的人和团队，欢迎聊聊任何有趣的技术与点子。</p>
        <div class="cta-actions">
          <a class="btn btn-white" href="mailto:2772645119@qq.com">联系我 →</a>
          <a class="btn btn-ghost-w" :href="withBase('/works/')">先看看作品</a>
        </div>
      </div>
    </div>
  </section>
</template>