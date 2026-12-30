import {defineConfig} from 'vitepress'
import tailwindcss from '@tailwindcss/vite'
import markdownItFootnote from 'markdown-it-footnote'
// @ts-ignore
import markdownItTaskLists from 'markdown-it-task-lists'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: 'Kenneth 的技术小站',
    description: '在代码与创造之间，持续构建',
    lang: 'zh-CN',
    // ⚠️ 部署到 GitHub Pages 项目站点时，base 必须是 '/仓库名/'
    base: '/kenneth-website/',
    // 三态主题由自定义脚本管理，禁用 VitePress 默认的主题切换
    appearance: false,
    head: [
        // 浏览器标签页图标（favicon），href 需带 base 前缀
        ['link', {rel: 'icon', type: 'image/png', href: '/kenneth-website/icons/favicon.png'}],
        // 提前设置 data-theme，避免首屏闪烁
        [
            'script',
            {},
            `(function(){var dark=false;try{var m=localStorage.getItem('theme');dark=(m==='dark')||(m!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);}catch(e){dark=window.matchMedia('(prefers-color-scheme: dark)').matches;}document.documentElement.setAttribute('data-theme',dark?'dark':'light');})();`
        ]
    ],
    themeConfig: {},
    // 提取 h2/h3 标题到 page.headers，供详情页自动生成目录
    markdown: {
        headers: {
            level: [2, 3]
        },
        // 同时支持 [TOC] 与 [[toc]] 两种目录语法
        toc: {
            pattern: /^\[\[?toc\]\]?$/i
        },
        // 数学公式（LaTeX，走 markdown-it-mathjax3）
        math: true,
        config: (md) => {
            md.use(markdownItFootnote)
            md.use(markdownItTaskLists)
        }
    },
    vite: {
        plugins: [tailwindcss()]
    }
})