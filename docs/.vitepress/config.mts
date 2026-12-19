import {defineConfig} from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    lang: 'zh-CN',
    title: '我的技术小站',
    description: '记录 · 沉淀 · 分享',
    // ⚠️ 部署到 GitHub Pages 项目站点时，base 必须是 '/仓库名/'
    // 若用「用户名.github.io」仓库（用户站点），则写 '/'
    base: '/kenneth-website/',

    themeConfig: {
        logo: '/logo.svg',
        nav: [
            {text: '首页', link: '/'},
            {text: '笔记', link: '/posts/hello'},
            // {text: '作品', link: '/projects/'},
            // {text: '关于', link: '/about'},
        ],
        sidebar: [
            {
                text: 'Python',
                items: [
                    // {text: '你好，世界', link: '/posts/hello'},
                    {text: 'Python 基础篇', link: '/posts/python/Python 基础篇'},
                    {text: 'Python 进阶篇', link: '/posts/python/Python 进阶篇'},
                ],
            },
        ],
        // 本地搜索，零外部依赖、构建时生成索引
        search: {provider: 'local'},
        outline: {level: [1, 3]},      // 右侧大纲显示到 h1~h3（h1 作为一级目录，h2 作为其子项）
        lastUpdated: {text: '最后更新'},
        editLink: {
            pattern: 'https://github.com/KennethCreative/kenneth-website/edit/main/docs/:path',
            text: '在 GitHub 上编辑此页',
        },
        socialLinks: [
            {icon: 'github', link: 'https://github.com/KennethCreative'},
        ],
        footer: {message: '以 MIT 许可发布', copyright: 'Copyright © 2026 KennethCreative.com'},
    },
})