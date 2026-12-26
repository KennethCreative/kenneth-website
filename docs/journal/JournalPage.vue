<script setup>
import { withBase } from 'vitepress'
</script>

<template>
  <section class="subhero">
    <div class="wrap">
      <div class="reveal">
        <span class="eyebrow">Fragments</span>
        <h1 class="section-title">碎片</h1>
        <p class="section-sub">一些不成体系的想法、几句随笔、几个随手记下的观察。放这儿不是为了日更，只是不想让它们散落在各处。正文多发布在外部平台，↗ 即可跳转阅读。</p>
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
        <div class="panel reveal">
          <h3>时间线</h3>
          <p class="hint">按时间倒序 · ↗ 跳转外部原文</p>
          <div class="timeline">
            <div class="tl-item" data-cat="proj">
              <div class="tl-date">2026.12</div>
              <h4>重构个人站的视觉体系：深蓝灰与暖橙</h4>
              <p>一次面向「电子名片」的视觉重构，从配色比例聊到动效节奏。</p>
              <a class="go" href="#">阅读原文 ↗</a>
            </div>
            <div class="tl-item" data-cat="proj">
              <div class="tl-date">2026.11</div>
              <h4>用 CRDT 做本地优先笔记的三个坑</h4>
              <p>冲突合并、离线队列与冷启动优化，从 Nebula 的实践里拆出来。</p>
              <a class="go" href="#">阅读原文 ↗</a>
            </div>
            <div class="tl-item" data-cat="life">
              <div class="tl-date">2026.10</div>
              <h4>把通勤路上的光拍了下来</h4>
              <p>连着两周早起，才发现同一条街在清晨和黄昏完全是两张脸。</p>
              <a class="go" :href="withBase('/gallery/')">看看影集 →</a>
            </div>
            <div class="tl-item" data-cat="note">
              <div class="tl-date">2026.09</div>
              <h4>把重复的日常，交给 Python 自动化</h4>
              <p>几个真实的小脚本，每天帮我省下二十分钟的机械劳动。</p>
              <a class="go" href="#">阅读原文 ↗</a>
            </div>
            <div class="tl-item" data-cat="note">
              <div class="tl-date">2026.08</div>
              <h4>为什么我还在用命令行写完大部分代码</h4>
              <p>不是为了显摆，而是它让我的注意力留在问题本身。</p>
              <a class="go" href="#">阅读原文 ↗</a>
            </div>
            <div class="tl-item" data-cat="life">
              <div class="tl-date">2026.06</div>
              <h4>关于慢下来的一些想法</h4>
              <p>项目做多了才明白，留白和迭代同样重要。</p>
              <a class="go" href="#">阅读原文 ↗</a>
            </div>
          </div>
        </div>

        <div class="reveal" style="display:flex;flex-direction:column;gap:20px;">
          <div class="now-card">
            <h3><span class="live"></span>我最近在…</h3>
            <div class="now-row"><span class="k">做</span><span class="v">重构个人站视觉体系，深蓝灰 + 暖橙</span></div>
            <div class="now-row"><span class="k">想</span><span class="v">把碎片的内容做成知识网状索引</span></div>
            <div class="now-row"><span class="k">读</span><span class="v">《设计中的设计》，重看「留白」这一章</span></div>
            <div class="now-row"><span class="k">玩</span><span class="v">入睡前用 three.js 调粒子，纯属放松</span></div>
          </div>
          <div class="panel" style="flex:1;">
            <h3>标签云</h3>
            <p class="hint">这些碎片串起来的关键词</p>
            <div class="tagcloud">
              <a href="#">设计</a><a href="#">Python</a><a href="#">Rust</a><a href="#">three.js</a>
              <a href="#">摄影</a><a href="#">随笔</a><a href="#">效率</a><a href="#">开源</a>
              <a href="#">命令行</a><a href="#">生活</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>