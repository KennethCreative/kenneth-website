<script setup lang="ts">
import {withBase} from 'vitepress'

function scrollToTop() {
  window.scrollTo({top: 0, behavior: 'smooth'})
}
</script>

<template>
  <footer class="footer">
    <div class="footer-glow"></div>
    <div class="footer-main">
      <div class="footer-brand">
        <a class="footer-logo" :href="withBase('/home/')">
          <img class="brand-mark" :src="withBase('/icons/logo.png')" alt="Kenneth">
          <span class="brand-text">Kenneth 的技术小站</span>
        </a>
        <p class="footer-desc">一个热爱编程也热爱生活的技术小站。<br>记录构建，分享思考，留下路上的光。</p>
        <div class="footer-social">
          <a href="https://github.com/kennethcreative" target="_blank" aria-label="GitHub">
            <svg viewBox="0 0 24 24">
              <path
                  d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.09.68-.22.68-.48v-1.7c-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5.02-.35c1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/>
            </svg>
          </a>
          <a href="mailto:2772645119@qq.com" aria-label="邮箱">
            <svg viewBox="0 0 24 24">
              <path
                  d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5Zm2.4 2L12 12.5 19.6 7H4.4ZM20 8.2l-7.4 5.2a1 1 0 0 1-1.2 0L4 8.2V19h16V8.2Z"/>
            </svg>
          </a>
          <a :href="withBase('/gallery/')" aria-label="影集">
            <svg viewBox="0 0 24 24">
              <path
                  d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 11.5L8 13l2.5 3 3.5-4.5L20 18.5V7H5v9.5ZM9 10.5A1.5 1.5 0 1 1 9 7.5a1.5 1.5 0 0 1 0 3Z"/>
            </svg>
          </a>
        </div>
      </div>
      <div class="footer-col">
        <h4>探索</h4>
        <a :href="withBase('/home/')">首页</a>
        <a :href="withBase('/works/')">作品</a>
        <a :href="withBase('/gallery/')">影集</a>
        <a :href="withBase('/about/')">关于</a>
      </div>
      <div class="footer-col">
        <h4>项目</h4>
        <a :href="withBase('/works/')">Nebula 笔记</a>
        <a :href="withBase('/works/')">Atlas 观测台</a>
        <a :href="withBase('/works/')">Prism 配色室</a>
      </div>
      <div class="footer-col">
        <h4>联系</h4>
        <p class="footer-cta">聊点有意思的？</p>
        <a class="footer-mail" href="mailto:2772645119@qq.com">2772645119@qq.com</a>
        <a class="footer-mail" href="#">微信：19113276204</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Kenneth · Built with VitePress & ☕</span>
      <a class="back-top" href="#" @click.prevent="scrollToTop">↑ 回到顶部</a>
    </div>
  </footer>
</template>