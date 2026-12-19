import {defineConfig} from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
    lang: 'zh-CN',
    title: 'Kenneth 的技术小站',
    description: '记录 · 沉淀 · 分享',
    // ⚠️ 部署到 GitHub Pages 项目站点时，base 必须是 '/仓库名/'
    // 若用「用户名.github.io」仓库（用户站点），则写 '/'
    base: '/kenneth-website/',

    // 浏览器标签页图标（favicon），href 需带上 base 前缀
    head: [
        ['link', {rel: 'icon', type: 'image/svg+xml', href: '/kenneth-website/favicon.svg'}],
    ],

    themeConfig: {
        logo: '/logo.svg',
        nav: [
            {text: '首页', link: '/'},
            {text: '笔记', link: '/posts/index'},
            {text: '作品', link: '/projects/index'},
            {text: '关于', link: '/about/index'}, // 不显示 sidebar
        ],
        // 按路径前缀分组：不同栏目只显示各自的侧边栏
        sidebar: {
            // 「笔记」栏目：/posts/** 下的页面显示这一组
            '/posts/': [
                {
                    text: 'Python',
                    items: [
                        {text: 'Python 基础篇', link: '/posts/python/Python 基础篇'},
                        {text: 'Python 进阶篇', link: '/posts/python/Python 进阶篇'},
                    ],
                },
            ],
            // 「作品」栏目：/projects/** 下的页面显示这一组
            '/projects/': [
                {
                    text: '作品集',
                    items: [
                        {text: '作品集1', link: '/projects/projects1'},
                        {text: '作品集2', link: '/projects/projects2'},
                    ],
                },
            ],
            // 「关于」栏目不在此配置，因此 /about/** 不显示侧边栏
        },
        // 本地搜索，零外部依赖、构建时生成索引
        search: {
            provider: 'local',
            options: {
                translations: {
                    button: {buttonText: '搜索文档', buttonAriaLabel: '搜索文档'},
                    modal: {
                        displayDetails: '显示详细列表',
                        resetButtonTitle: '清除查询条件',
                        backButtonTitle: '关闭搜索',
                        noResultsText: '未找到相关结果',
                        footer: {
                            selectText: '选择',
                            selectKeyAriaLabel: '回车',
                            navigateText: '切换',
                            navigateUpKeyAriaLabel: '上箭头',
                            navigateDownKeyAriaLabel: '下箭头',
                            closeText: '关闭',
                            closeKeyAriaLabel: 'Esc 键',
                        },
                    },
                },
            },
        },
        outline: {level: [1, 3], label: '本页目录'},   // 右侧大纲显示 h1~h3，h1 作为一级目录
        lastUpdated: {text: '最后更新'},
        docFooter: {prev: '上一页', next: '下一页'},
        editLink: {
            pattern: 'https://github.com/KennethCreative/kenneth-website/edit/main/docs/:path',
            text: '在 GitHub 上编辑此页',
        },
        // 主题内置文案中文化
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
        langMenuLabel: '切换语言',
        skipToContentLabel: '跳到主要内容',
        notFound: {
            title: '页面未找到',
            quote: '你访问的页面不存在或已被移除。',
            linkLabel: '返回首页',
            linkText: '带我回首页',
        },
        socialLinks: [
            {icon: 'github', link: 'https://github.com/KennethCreative'},
        ],
        footer: {message: '以 MIT 许可发布', copyright: 'Copyright © 2026 KennethCreative.com'},
    },
})