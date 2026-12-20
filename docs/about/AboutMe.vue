<script setup>
import {withBase} from 'vitepress'

const mottos = [
  '保持好奇，持续构建',
  '把复杂留给自己，把简单交给用户',
  '代码会老，解决问题的思考不会',
]

const skills = [
  {label: '前端', tags: ['Vue.js', 'React', 'TypeScript', 'Vite']},
  {label: '后端', tags: ['Java', 'Python', 'Node.js']},
  {label: '基础设施', tags: ['Docker', 'Kubernetes', 'Cloudflare']},
  {label: '其他', tags: ['MySQL', 'Redis', 'MongoDB', '一点点设计']},
]

const socials = [
  {
    name: '哔哩哔哩',
    handle: '完善中……',
    desc: '分享技术视频与折腾日常',
    url: '',
    comingSoon: true,
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17.813 4.653h.854q2.266.08 3.773 1.574Q23.946 7.72 24 9.987v7.36q-.054 2.266-1.56 3.773c-1.506 1.507-2.262 1.524-3.773 1.56H5.333q-2.266-.054-3.773-1.56C.053 19.614.036 18.858 0 17.347v-7.36q.054-2.267 1.56-3.76t3.773-1.574h.774l-1.174-1.12a1.23 1.23 0 0 1-.373-.906q0-.534.373-.907l.027-.027q.4-.373.92-.373t.92.373L9.653 4.44q.107.106.187.213h4.267a.8.8 0 0 1 .16-.213l2.853-2.747q.4-.373.92-.373c.347 0 .662.151.929.4s.391.551.391.907q0 .532-.373.906zM5.333 7.24q-1.12.027-1.88.773q-.76.748-.786 1.894v7.52q.026 1.146.786 1.893t1.88.773h13.334q1.12-.026 1.88-.773t.786-1.893v-7.52q-.026-1.147-.786-1.894t-1.88-.773zM8 11.107q.56 0 .933.373q.375.374.4.96v1.173q-.025.586-.4.96q-.373.375-.933.374c-.56-.001-.684-.125-.933-.374q-.375-.373-.4-.96V12.44q0-.56.386-.947q.387-.386.947-.386m8 0q.56 0 .933.373q.375.374.4.96v1.173q-.025.586-.4.96q-.373.375-.933.374c-.56-.001-.684-.125-.933-.374q-.375-.373-.4-.96V12.44q.025-.586.4-.96q.373-.373.933-.373"/></svg>',
  },
  {
    name: 'CSDN',
    handle: 'Kenneth_Creative',
    desc: '沉淀图文教程与踩坑记录',
    url: 'https://blog.csdn.net/m0_60631827',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4.693 13.638c-.497.568-1.363.63-1.712.63c-.648 0-1.144-.164-1.474-.488c-.313-.307-.478-.76-.489-1.346c-.025-1.358.744-2.762 2.074-2.762c.635 0 1.124.455 1.311.644a.34.34 0 0 0 .282.099a.38.38 0 0 0 .241-.159c.068-.087.135-.237.138-.401s-.057-.344-.243-.49a2.64 2.64 0 0 0-1.668-.591c-.819 0-1.627.376-2.218 1.033c-.621.691-.953 1.63-.935 2.646c.015.815.282 1.5.773 1.982c.528.518 1.3.791 2.235.791c1.097 0 1.776-.325 2.154-.597a.58.58 0 0 0 .24-.456a.7.7 0 0 0-.208-.497c-.23-.248-.448-.101-.503-.037Zm4.97-2.15a8 8 0 0 0-.698-.248q-.237-.072-.45-.131c-.922-.26-1.027-.5-1.017-.68c.022-.363.515-.853 1.352-.792c.607.045 1.015.509 1.205.781c.149.214.371.135.434.095a.6.6 0 0 0 .309-.514a.63.63 0 0 0-.209-.488a2.654 2.654 0 0 0-3.347-.273c-.456.323-.744.772-.77 1.202c-.064 1.061 1.015 1.366 1.803 1.588c.214.061.429.127.667.202c1.14.357 1.173.717 1.092 1.267c-.082.556-.696.834-1.685.761c-1.029-.076-1.464-.61-1.612-.901c-.05-.098-.205-.248-.413-.156c-.514.229-.473.731-.26.993c.339.416 1.15 1.035 2.667 1.035c1.734 0 2.255-.875 2.378-1.64c.092-.572-.022-1.028-.348-1.396c-.236-.267-.592-.495-1.101-.706Zm6.777-2.165c-.598-.431-1.393-.61-2.36-.532c-.712.058-1.274.243-1.335.263l-.006.002a.44.44 0 0 0-.297.379l-.47 5.201a.34.34 0 0 0 .247.35l.072.02l.066.018l.086.021a8 8 0 0 0 1.64.183c.972 0 1.765-.23 2.36-.684c.764-.583 1.141-1.5 1.118-2.725c-.021-1.135-.398-1.974-1.121-2.495Zm-.662 4.461c-.836.639-2.09.562-2.677.481a.13.13 0 0 1-.109-.137l.397-4.248a.11.11 0 0 1 .086-.1c.999-.241 1.777-.168 2.312.218c.189.137.348.331.471.568c.176.339.277.765.286 1.234c.017.916-.24 1.583-.765 1.984Zm8.189-3.374a1.9 1.9 0 0 0-.432-.919c-.399-.465-1.029-.689-1.848-.689c-.734 0-1.372.228-1.947.799c.007-.086.019-.159.018-.223s-.017-.116-.066-.163c-.048-.045-.077-.067-.127-.077s-.122-.008-.256-.006a.587.587 0 0 0-.589.54s-.325 3.874-.428 5.165a.3.3 0 0 0 .073.228a.36.36 0 0 0 .26.131h.387a.224.224 0 0 0 .226-.205l.273-2.929l.014-.147a2 2 0 0 1 .082-.412q.021-.068.047-.14c.245-.694.803-1.72 1.971-1.694c.84.018 1.449.455 1.385 1.114c-.101 1.034-.266 3.1-.358 4.14c-.019.209.182.273.252.273h.304a.44.44 0 0 0 .444-.404s.185-2.127.294-3.352l.048-.532a2 2 0 0 0-.026-.5Z"/></svg>',
  },
  {
    name: 'GitHub',
    handle: 'KennethCreative',
    desc: '开源代码与项目主场',
    url: 'https://github.com/KennethCreative',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  },
]

const contacts = [
  {
    label: '邮箱',
    value: '2772645119@qq.com',
    href: 'mailto:2772645119@qq.com',
    note: '欢迎就技术、合作或任何有趣的事来信'
  },
  {label: '微信', value: '19113276204', note: '备注「技术小站」，方便通过'},
]

function handleSocialClick(s, e) {
  if (s.comingSoon) {
    e.preventDefault()
    alert('完善中……')
  }
}
</script>

<template>
  <div class="about-wrap">
    <div class="about-left">
      <h1 class="about-title">你好，我是 Kenneth</h1>

      <p class="about-intro">
        我是一名全栈开发者，也是个停不下来的技术爱好者。相信代码不只是功能，更是理解世界、表达创造的一种方式——所以既享受把复杂问题拆解成优雅方案的时刻，也着迷于把一个模糊的想法亲手变成可用的产品。
      </p>
      <p class="about-intro">
        工作之外，我热爱生活里那些具体的小事：一杯咖啡、一次夜跑、一段旅行。持续学习、乐于分享，期待与同样对技术抱有热情的个人和团队相遇，一起折腾点有意思的东西。
      </p>

      <div class="motto-list">
        <span v-for="m in mottos" :key="m" class="motto-item">{{ m }}</span>
      </div>

      <h2 class="section-title">技能标签</h2>
      <div class="skill-groups">
        <div v-for="g in skills" :key="g.label" class="skill-group">
          <span class="skill-label">{{ g.label }}</span>
          <span class="skill-tags">
            <span v-for="t in g.tags" :key="t" class="skill-tag">{{ t }}</span>
          </span>
        </div>
      </div>

      <h2 class="section-title">找到我</h2>
      <div class="social-grid">
        <a v-for="s in socials" :key="s.name" class="social-card" :href="s.url"
           :target="s.url ? '_blank' : undefined" rel="noopener noreferrer" @click="handleSocialClick(s, $event)">
          <span class="social-icon" v-html="s.icon"></span>
          <span class="social-info">
            <span class="social-name">{{ s.name }}</span>
            <span class="social-handle">{{ s.handle }}</span>
            <span class="social-desc">{{ s.desc }}</span>
          </span>
        </a>
      </div>
    </div>

    <div class="about-right">
      <img class="about-illustration" :src="withBase('/about-illustration.png')" alt="开发者工作场景插画"/>

      <div class="contact-block">
        <h2 class="section-title">联系我</h2>
        <div class="contact-list">
          <a v-for="c in contacts" :key="c.label" class="contact-item" :href="c.href"
             :target="c.href ? '_blank' : undefined" rel="noopener noreferrer">
            <span class="contact-label">{{ c.label }}</span>
            <span class="contact-value">{{ c.value }}</span>
            <span class="contact-note">{{ c.note }}</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-wrap {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 48px;
  align-items: stretch;
  width: 100%;
  max-width: 1280px;
}

.about-left {
  /* outline: 1px solid red; */
}

.about-right {
  min-width: 0;
  /* outline: 1px solid red; */

  /* 这里我希望图片和「联系我」纵轴方向两段对齐 */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

@media (max-width: 960px) {
  .about-wrap {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

.about-title {
  font-size: 30px;
  line-height: 40px;
  color: var(--vp-c-text-strong);
  margin: 0 0 20px;
}

.about-intro {
  font-size: 15px;
  line-height: 1.9;
  color: var(--vp-c-text-2);
  text-align: justify;
  margin: 0 0 16px;
}

.motto-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 24px 0 8px;
}

.motto-item {
  font-size: 13px;
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.section-title {
  font-size: 18px;
  color: var(--vp-c-text-strong);
  margin: 36px 0 16px;
}

.skill-groups {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skill-group {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.skill-label {
  flex: none;
  width: 72px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-strong);
  padding-top: 4px;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-tag {
  font-size: 13px;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  background: var(--vp-card-bg);
}

.social-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

@media (max-width: 640px) {
  .social-grid {
    grid-template-columns: 1fr;
  }
}

.social-card {
  display: flex;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-card-bg);
  text-decoration: none;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.social-card:hover {
  transform: translateY(-3px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 10px 20px rgba(43, 54, 72, 0.08);
}

.social-icon {
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--vp-c-brand-1);
}

.social-icon :deep(svg) {
  width: 24px;
  height: 24px;
  display: block;
}

.social-info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.social-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-strong);
}

.social-handle {
  font-size: 12px;
  color: var(--vp-c-brand-1);
}

.social-desc {
  font-size: 12px;
  color: var(--vp-c-text-2);
  line-height: 1.5;
}


.about-illustration {
  display: block;
  width: 100%;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(43, 54, 72, 0.12);
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-card-bg);
  text-decoration: none;
}

.contact-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-text-strong);
}

.contact-value {
  font-size: 14px;
  color: var(--vp-c-brand-1);
}

.contact-note {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
</style>