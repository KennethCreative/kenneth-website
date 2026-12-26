import {defineConfig} from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    title: 'Kenneth',
    description: '在代码与创造之间，持续构建',
    lang: 'zh-CN',
    // ⚠️ 部署到 GitHub Pages 项目站点时，base 必须是 '/仓库名/'
    base: '/kenneth-website/',
    // 三态主题由自定义脚本管理，禁用 VitePress 默认的主题切换
    appearance: false,
    head: [
        // 提前设置 data-theme，避免首屏闪烁
        [
            'script',
            {},
            `(function(){var dark=false;try{var m=localStorage.getItem('theme');dark=(m==='dark')||(m!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);}catch(e){dark=window.matchMedia('(prefers-color-scheme: dark)').matches;}document.documentElement.setAttribute('data-theme',dark?'dark':'light');})();`
        ]
    ],
    themeConfig: {}
})