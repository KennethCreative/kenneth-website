<script setup>
defineProps({
  // 项目分组，personal 或 team
  group: {type: String, required: true},
})

const data = {
  personal: [
    {
      name: 'Nebula 边缘笔记',
      desc: '一款主打「断网也能写」的本地优先笔记应用，用 CRDT 实现多端无冲突同步，冷启动不到一秒。',
      tags: ['Tauri', 'Rust', 'React', 'CRDT']
    },
    {
      name: 'Prism 配色实验室',
      desc: '面向开发者的无障碍配色工具，实时校验对比度并自动生成符合 WCAG 的色板。',
      tags: ['Vue 3', 'WebGL', 'Color Theory']
    },
    {
      name: 'Drift 终端仪表盘',
      desc: '把枯燥的命令行监控变成可配置的炫酷 TUI 面板，支持插件化扩展。',
      tags: ['Go', 'Bubble Tea', 'WebSocket']
    },
    {
      name: 'Lumen 静态图床',
      desc: '基于对象存储的极简图床，拖拽上传、自动压缩、一键外链，专为写作者打造。',
      tags: ['Cloudflare Workers', 'R2', 'Svelte']
    },
    {
      name: 'Echo 语音日记',
      desc: '端侧语音转文字的私密日记，语音不出设备，本地向量检索你的过往。',
      tags: ['Whisper.cpp', 'Electron', 'SQLite']
    },
    {
      name: 'Kite 轻量规则引擎',
      desc: '给业务同学用的可视化规则引擎，拖拽条件即生成可执行逻辑，无需发版。',
      tags: ['TypeScript', 'AST', 'Monaco Editor']
    },
  ],
  team: [
    {
      name: 'Atlas 微服务观测平台',
      desc: '一站式链路追踪与指标告警平台，日处理百亿级 Span，助力故障定位提速 10 倍。',
      tags: ['Kubernetes', 'OpenTelemetry', 'ClickHouse']
    },
    {
      name: 'Current 实时协作文档',
      desc: '支持百人同时在线编辑的协同文档，光标级实时同步，体验接近本地。',
      tags: ['Yjs', 'WebSocket', 'NestJS']
    },
    {
      name: 'Vertex 低代码搭建器',
      desc: '面向运营的活动页低代码平台，拖拽生成页面，发布效率提升 5 倍。',
      tags: ['React', 'Node.js', 'DSL']
    },
    {
      name: 'Harbor 前端制品库',
      desc: '统一的前端依赖与产物管理平台，内置缓存与灰度分发，构建提速 40%。',
      tags: ['pnpm', 'Nx', 'MinIO']
    },
    {
      name: 'Pulse A/B 实验平台',
      desc: '让产品决策有据可依的实验平台，分流、埋点、显著性分析一条龙。',
      tags: ['Python', 'FastAPI', 'ClickHouse']
    },
    {
      name: 'Beacon 智能客服中台',
      desc: '融合大模型与知识库的客服中台，意图识别准确率 92%，7×24 在线。',
      tags: ['LLM', 'RAG', 'LangChain', 'Go']
    },
  ],
}
</script>

<template>
  <div class="project-grid">
    <article v-for="p in data[group]" :key="p.name" class="project-card">
      <div class="project-thumb">{{ p.name[0] }}</div>
      <div class="project-body">
        <div class="project-name">{{ p.name }}</div>
        <div class="project-desc">{{ p.desc }}</div>
        <div class="project-tags">
          <span v-for="t in p.tags" :key="t" class="project-tag">{{ t }}</span>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
}

.project-card {
  background: var(--vp-card-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 12px 24px rgba(43, 54, 72, 0.08);
}

.project-thumb {
  aspect-ratio: 16 / 9;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 44px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-bg-soft);
}

.project-body {
  padding: 16px 20px 20px;
}

.project-name {
  font-size: 17px;
  font-weight: 600;
  color: var(--vp-c-text-strong);
  margin-bottom: 8px;
}

.project-desc {
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  margin-bottom: 14px;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.project-tag {
  font-size: 12px;
  line-height: 1;
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
</style>