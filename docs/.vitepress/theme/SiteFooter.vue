<script setup>
import {withBase} from 'vitepress'

const year = new Date().getFullYear()

function backToTop() {
  window.scrollTo({top: 0, behavior: 'smooth'})
}
</script>

<template>
  <footer class="site-footer">
    <!-- 顶部渐变线 -->
    <div class="footer-glow"></div>

    <div class="footer-main">
      <!-- 品牌栏 -->
      <div class="footer-brand">
        <a class="footer-logo" :href="withBase('/')">
          <span class="logo-mark">K</span>
          <span class="logo-text">Kenneth</span>
        </a>
        <p class="footer-desc">一个热爱编程也热爱生活的技术小站，<br/>记录构建，分享思考。</p>
        <div class="footer-social">
          <a href="https://github.com/KennethCreative" aria-label="GitHub" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path
                  d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.8c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/>
            </svg>
          </a>
          <a href="mailto:2772645119@qq.com" aria-label="邮箱">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path
                  d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5Zm2.4 2L12 12.5 19.6 7H4.4ZM20 8.2l-7.4 5.2a1 1 0 0 1-1.2 0L4 8.2V19h16V8.2Z"/>
            </svg>
          </a>
          <!-- 暂时不做 RSS 订阅服务-->
          <!-- <a :href="withBase('/feed.xml')" aria-label="RSS">-->
          <!--   <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">-->
          <!--     <path-->
          <!--         d="M4 11a9 9 0 0 1 9 9h-2.5A6.5 6.5 0 0 0 4 13.5V11Zm0-4a13 13 0 0 1 13 13h-2.5A10.5 10.5 0 0 0 4 9.5V7Zm2.5 9a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"/>-->
          <!--   </svg>-->
          <!-- </a>-->
        </div>
      </div>

      <!-- 探索 -->
      <div class="footer-col">
        <h4>探索</h4>
        <a :href="withBase('/')">首页</a>
        <a :href="withBase('/posts/index')">笔记</a>
        <a :href="withBase('/projects/index')">作品</a>
        <a :href="withBase('/about/index')">关于</a>
      </div>

      <!-- 项目 -->
      <div class="footer-col">
        <h4>项目</h4>
        <a :href="withBase('/projects/index')">Nebula 笔记</a>
        <a :href="withBase('/projects/index')">Drift 仪表盘</a>
        <a :href="withBase('/projects/index')">Pulse 实验台</a>
      </div>

      <!-- 联系 -->
      <div class="footer-col">
        <h4>联系</h4>
        <p class="footer-cta">聊点有意思的？</p>
        <a href="mailto:2772645119@qq.com">邮箱：2772645119@qq.com</a>
        <a href="https://weixin.qq.com/" target="_blank" rel="noopener">微信：19113276204</a>
      </div>
    </div>

    <!-- 底栏 -->
    <div class="footer-bottom">
      <span>© {{ year }} Kenneth · Built with VitePress &amp; ☕</span>
      <button class="back-top" @click="backToTop">↑ 回到顶部</button>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  background: #232d3d;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 80px;
}

.footer-glow {
  height: 3px;
  background: linear-gradient(90deg, #2b3648, #ff7a45, #2b3648);
}

.footer-main {
  max-width: 1120px;
  margin: 0 auto;
  padding: 48px 24px 32px;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 32px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #fff;
}

.logo-mark {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: #ff7a45;
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 700;
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.footer-desc {
  font-size: 14px;
  line-height: 1.7;
  margin: 16px 0;
}

.footer-social {
  display: flex;
  gap: 12px;
}

.footer-social a {
  color: rgba(255, 255, 255, 0.6);
  transition: 0.3s;
  display: inline-flex;
}

.footer-social a:hover {
  color: #ff7a45;
  transform: translateY(-3px);
}

.footer-col h4 {
  color: #fff;
  font-size: 14px;
  margin: 0 0 14px;
  letter-spacing: 0.5px;
}

.footer-col a {
  display: block;
  color: rgba(255, 255, 255, 0.65);
  text-decoration: none;
  font-size: 14px;
  padding: 5px 0;
  transition: 0.3s;
}

.footer-col a:hover {
  color: #ff7a45;
  transform: translateX(3px);
}

.footer-cta {
  color: #fff;
  font-size: 14px;
  margin: 0 0 8px;
}

.footer-bottom {
  max-width: 1120px;
  margin: 0 auto;
  padding: 18px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
}

.back-top {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  font-size: 13px;
  transition: 0.3s;
}

.back-top:hover {
  color: #ff7a45;
}

@media (max-width: 768px) {
  .footer-main {
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }

  .footer-brand {
    grid-column: 1/-1;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
}
</style>