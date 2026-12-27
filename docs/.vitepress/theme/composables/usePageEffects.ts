/**
 * 页面级交互：渐入、计数、筛选。
 * 这些效果依赖当前路由渲染出的 DOM，由 Layout 在挂载与路由切换时重新初始化。
 */

let revealIO: IntersectionObserver | null = null
let countIO: IntersectionObserver | null = null

/**
 * 运行计数动画
 * @param el 计数元素
 */
function runCount(el: HTMLElement) {
    const end = parseFloat(el.dataset.count || '0')
    const dur = 1600
    const t0 = performance.now()
    const step = (now: number) => {
        const p = Math.min((now - t0) / dur, 1)
        const ease = 1 - Math.pow(1 - p, 3)
        el.textContent = Math.round(end * ease).toLocaleString()
        if (p < 1) requestAnimationFrame(step)
        else el.textContent = end.toLocaleString()
    }
    requestAnimationFrame(step)
}

/**
 * 初始化渐入动画
 */
function initReveal() {
    if (revealIO) revealIO.disconnect()
    revealIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                const el = e.target as HTMLElement
                const delay = parseFloat(el.dataset.delay || '0')
                setTimeout(() => el.classList.add('in'), delay * 1000)
                revealIO!.unobserve(el)
            }
        })
    }, {threshold: 0.12, rootMargin: '0px 0px -8% 0px'})

    const reveals = document.querySelectorAll('.reveal')
    reveals.forEach((el) => {
        const node = el as HTMLElement
        if (!node.hasAttribute('data-delay')) {
            const parent = node.parentElement
            const sibs = Array.from(parent ? parent.children : []).filter((c) => c.classList.contains('reveal'))
            const idx = sibs.indexOf(node)
            node.dataset.delay = (idx >= 0 ? idx * 0.09 : 0).toFixed(2)
        }
        revealIO!.observe(node)
    })
}

/**
 * 初始化计数动画
 */
function initCounters() {
    if (countIO) countIO.disconnect()
    countIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.querySelectorAll('[data-count]').forEach((n) => runCount(n as HTMLElement))
                countIO!.unobserve(e.target)
            }
        })
    }, {threshold: 0.5})
    document.querySelectorAll('[data-count-root]').forEach((el) => countIO!.observe(el))
}

/**
 * 初始化筛选动画
 */
function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
        const targetSel = (group as HTMLElement).dataset.filterGroup || ''
        const chips = group.querySelectorAll('.chip')
        const items = document.querySelectorAll(targetSel + ' [data-cat]')
        chips.forEach((chip) => {
            chip.addEventListener('click', () => {
                chips.forEach((c) => c.classList.remove('active'))
                chip.classList.add('active')
                const f = (chip as HTMLElement).dataset.filter
                items.forEach((it) => {
                    const show = f === 'all' || (it as HTMLElement).dataset.cat === f
                    ;(it as HTMLElement).style.display = show ? '' : 'none'
                })
            })
        })
    })
}

export function initPageEffects() {
    initReveal()
    initFilters()
    initCounters()
}