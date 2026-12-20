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
        ['link', {rel: 'icon', type: 'image/png', href: '/kenneth-website/favicon.png'}],
    ],

    themeConfig: {
        logo: '/logo.png',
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
                    text: '技术笔记',
                },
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
                        {text: '个人作品', link: '/projects/personal-projects'},
                        {text: '团队作品', link: '/projects/team-projects'},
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
            {icon: 'github', link: 'https://github.com/KennethCreative', ariaLabel: 'GitHub'},
            {
                icon: {
                    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M4.693 13.638c-.497.568-1.363.63-1.712.63c-.648 0-1.144-.164-1.474-.488c-.313-.307-.478-.76-.489-1.346c-.025-1.358.744-2.762 2.074-2.762c.635 0 1.124.455 1.311.644a.34.34 0 0 0 .282.099a.38.38 0 0 0 .241-.159c.068-.087.135-.237.138-.401s-.057-.344-.243-.49a2.64 2.64 0 0 0-1.668-.591c-.819 0-1.627.376-2.218 1.033c-.621.691-.953 1.63-.935 2.646c.015.815.282 1.5.773 1.982c.528.518 1.3.791 2.235.791c1.097 0 1.776-.325 2.154-.597a.58.58 0 0 0 .24-.456a.7.7 0 0 0-.208-.497c-.23-.248-.448-.101-.503-.037Zm4.97-2.15a8 8 0 0 0-.698-.248q-.237-.072-.45-.131c-.922-.26-1.027-.5-1.017-.68c.022-.363.515-.853 1.352-.792c.607.045 1.015.509 1.205.781c.149.214.371.135.434.095a.6.6 0 0 0 .309-.514a.63.63 0 0 0-.209-.488a2.654 2.654 0 0 0-3.347-.273c-.456.323-.744.772-.77 1.202c-.064 1.061 1.015 1.366 1.803 1.588c.214.061.429.127.667.202c1.14.357 1.173.717 1.092 1.267c-.082.556-.696.834-1.685.761c-1.029-.076-1.464-.61-1.612-.901c-.05-.098-.205-.248-.413-.156c-.514.229-.473.731-.26.993c.339.416 1.15 1.035 2.667 1.035c1.734 0 2.255-.875 2.378-1.64c.092-.572-.022-1.028-.348-1.396c-.236-.267-.592-.495-1.101-.706Zm6.777-2.165c-.598-.431-1.393-.61-2.36-.532c-.712.058-1.274.243-1.335.263l-.006.002a.44.44 0 0 0-.297.379l-.47 5.201a.34.34 0 0 0 .247.35l.072.02l.066.018l.086.021a8 8 0 0 0 1.64.183c.972 0 1.765-.23 2.36-.684c.764-.583 1.141-1.5 1.118-2.725c-.021-1.135-.398-1.974-1.121-2.495Zm-.662 4.461c-.836.639-2.09.562-2.677.481a.13.13 0 0 1-.109-.137l.397-4.248a.11.11 0 0 1 .086-.1c.999-.241 1.777-.168 2.312.218c.189.137.348.331.471.568c.176.339.277.765.286 1.234c.017.916-.24 1.583-.765 1.984Zm8.189-3.374a1.9 1.9 0 0 0-.432-.919c-.399-.465-1.029-.689-1.848-.689c-.734 0-1.372.228-1.947.799c.007-.086.019-.159.018-.223s-.017-.116-.066-.163c-.048-.045-.077-.067-.127-.077s-.122-.008-.256-.006a.587.587 0 0 0-.589.54s-.325 3.874-.428 5.165a.3.3 0 0 0 .073.228a.36.36 0 0 0 .26.131h.387a.224.224 0 0 0 .226-.205l.273-2.929l.014-.147a2 2 0 0 1 .082-.412q.021-.068.047-.14c.245-.694.803-1.72 1.971-1.694c.84.018 1.449.455 1.385 1.114c-.101 1.034-.266 3.1-.358 4.14c-.019.209.182.273.252.273h.304a.44.44 0 0 0 .444-.404s.185-2.127.294-3.352l.048-.532a2 2 0 0 0-.026-.5Z"/></svg>',
                },
                link: 'https://blog.csdn.net/m0_60631827',
                ariaLabel: 'CSDN',
            },
        ],
        footer: {
            message: '一个热爱编程也热爱生活的技术小站，记录构建、分享思考。',
            copyright: '© 2026 Kenneth · Built with VitePress & ☕',
        },
    },
})