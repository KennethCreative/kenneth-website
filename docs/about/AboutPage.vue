<!--将本页的内容分为 3 层-->
<!--第 1 层：subhero 部分 -->
<!--第 2 层：关于页 面板/卡片集 部分 -->
<!--第 3 层：社交链接 部分 -->
<script setup>
import {withBase} from 'vitepress'
import MusicPlayer from '../.vitepress/theme/components/MusicPlayer.vue'

const SKILL_GROUPS = [
  {t: '语言', skills: ['Java', 'Python', 'TypeScript', 'Rust', 'SQL']},
  {t: '前端', skills: ['Vue.js', 'React', 'VitePress', 'Three.js']},
  {t: '工程', skills: ['Git', 'Docker', 'GitHub Actions', 'Linux']},
]

const ABOUT_STATS = [
  {count: '12', suffix: '+', label: '开源与实验项目'},
  {count: '50', suffix: '+', label: '照片收藏'},
  {count: '365', suffix: '+', label: '持续折腾的天数'},
]

const SOCIALS = [
  {ico: '💬', label: '微信', value: '19113276204', href: ''},
  {ico: '✉️', label: '邮箱', value: '2772645119@qq.com', href: 'mailto:2772645119@qq.com', target: ''},
  {ico: '🐙', label: 'GitHub', value: 'KennethCreative', href: 'https://github.com/kennethcreative', target: '_blank'},
]

const LIFE_CHIPS = ['✒️ 创作', '📷 摄影', '🎧 音乐', '☕ 咖啡', '🎮 游戏', '🏃 夜跑']
</script>


<template>
  <!-- subhero 部分 -->
  <section class="subhero">
    <div class="wrap">
      <div class="reveal">
        <span class="eyebrow">About</span>
        <h1 class="section-title">你好，我是 Kenneth</h1>
        <p class="section-sub">一个把想法做成东西的人。写代码，也摄影；相信工具要服务于具体的人。</p>
      </div>
    </div>
  </section>

  <!-- 关于页 面板/卡片集 部分 -->
  <section style="padding:20px 0 40px;">
    <div class="wrap about-cards">
      <!-- 引言格：Bento 网格（即：Bento 网格布局，一共 5 个网格） -->
      <div class="quote-grid reveal">
        <!-- 「照片位」单元格-->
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
        <!-- 无名单元格1 -->
        <div class="b-cell">
          <div class="b-ic">🛠</div>
          <p>从「我需要」，<br>到「我来做」。</p>
          <p>很多项目都始于自己用工具时的一个小别扭，然后决定动手。</p>
        </div>
        <!-- 无名单元格2 -->
        <div class="b-cell">
          <div class="b-ic">✨</div>
          <p>「把好奇做成东西的过程，<b>本身就很好玩</b>。」</p>
          <div class="b-sign">—— 我的作品观</div>
        </div>
        <!-- 「视频位」单元格 -->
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
        <!-- 「代码之外」单元格（分割作用） -->
        <div class="b-cell b-wide">
          <div class="b-ic">🌱</div>
          <div>
            <p><b>代码之外</b></p>
            <p>拍照、记录、折腾一切能跑起来的东西。相信认真做出来的小作品，比宏大空话更有力量。</p>
          </div>
        </div>
      </div>

      <!-- 「技能箱 + 能力数字带」区域 -->
      <div class="split split--half">
        <!-- 「技能箱」面板 -->
        <div class="panel ">
          <h3>技能箱</h3>
          <p class="hint">近期用得最多的工具</p>
          <div v-for="g in SKILL_GROUPS" :key="g.t" class="skill-group">
            <div class="t">{{ g.t }}</div>
            <div class="chips">
              <span v-for="s in g.skills" :key="s" class="skill">{{ s }}</span>
            </div>
          </div>
        </div>
        <!-- 能力数字带 -->
        <div class="stats-band reveal" data-count-root>
          <div v-for="s in ABOUT_STATS" :key="s.label" class="stat">
            <div class="n"><span :data-count="s.count">0</span><span class="s">{{ s.suffix }}</span></div>
            <div class="t">{{ s.label }}</div>
          </div>
        </div>
      </div>

      <!-- 「最近在听」区域 -->
      <MusicPlayer/>

      <!-- 「社交与生活」区域 -->
      <div class="split split--half">
        <!-- 「找到我」面板 -->
        <div class="panel reveal">
          <h3>找到我</h3>
          <p class="hint">欢迎聊技术、合作或纯交友</p>
          <ul class="social-list">
            <li v-for="s in SOCIALS" :key="s.label">
              <span class="ico">{{ s.ico }}</span>{{ s.label }}
              <a v-if="s.href" :href="s.href" :target="s.target || undefined">{{ s.value }}</a>
              <span v-else style="color:var(--ink)">{{ s.value }}</span>
            </li>
          </ul>
        </div>
        <!-- 「生活气」面板 -->
        <div class="panel reveal">
          <h3>生活气</h3>
          <p class="hint">工作之外的一些坐标</p>
          <div class="chips">
            <span v-for="c in LIFE_CHIPS" :key="c" class="skill">{{ c }}</span>
          </div>
          <p style="margin-top:18px;font-size:14px;color:var(--ink-2);">
            最近在读《设计中的设计》，喜欢的颜色是深蓝灰与暖橙。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA 部分 -->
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