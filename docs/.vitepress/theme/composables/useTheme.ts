/**
 * 主题切换
 */

import {computed, ref} from 'vue'

export type ThemeMode = 'auto' | 'light' | 'dark'

const THEME_KEY = 'theme'
const THEME_MODES: ThemeMode[] = ['auto', 'light', 'dark']

const THEME_ICONS: Record<ThemeMode, string> = {
    auto: '<svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-7v2h3a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2h3v-2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v11h16V5H4Z" fill="currentColor" stroke="none"/></svg>',
    light: '<svg viewBox="0 0 24 24"><path d="M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0-3a1 1 0 0 1 1 1v1a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1Zm0 16a1 1 0 0 1 1 1v1a1 1 0 0 1-2 0v-1a1 1 0 0 1 1-1ZM3 12a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1Zm15 0a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1ZM5.3 5.3a1 1 0 0 1 1.4 0l.7.7a1 1 0 1 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4Zm11.3 11.3a1 1 0 0 1 1.4 0l.7.7a1 1 0 1 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4ZM6.7 18.7a1 1 0 0 1 0-1.4l.7-.7a1 1 0 1 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0Zm11.3-11.3a1 1 0 0 1 0-1.4l.7-.7a1 1 0 1 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0Z" fill="currentColor" stroke="none"/></svg>',
    dark: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor" stroke="none"/></svg>',
}

const THEME_LABEL: Record<ThemeMode, string> = {
    auto: '跟随系统',
    light: '浅色模式',
    dark: '深色模式',
}

// 模块级单例：主题按钮与根节点同步，多个组件共用同一份状态。
const mode = ref<ThemeMode>('auto')
let sysDark: MediaQueryList | null = null
let sysListener: (() => void) | null = null
let initialized = false

function readTheme(): ThemeMode {
    try {
        const v = localStorage.getItem(THEME_KEY)
        return THEME_MODES.includes(v as ThemeMode) ? (v as ThemeMode) : 'auto'
    } catch (e) {
        return 'auto'
    }
}

function writeTheme(m: ThemeMode) {
    try {
        localStorage.setItem(THEME_KEY, m)
    } catch (e) {
    }
}

function resolveTheme(m: ThemeMode): 'light' | 'dark' {
    return m === 'auto' ? (sysDark && sysDark.matches ? 'dark' : 'light') : m
}

function render() {
    document.documentElement.setAttribute('data-theme', resolveTheme(mode.value))
}

const icon = computed(() => THEME_ICONS[mode.value])
const label = computed(() => THEME_LABEL[mode.value])

export function useTheme() {
    function init() {
        if (initialized) return
        initialized = true
        sysDark = window.matchMedia('(prefers-color-scheme: dark)')
        mode.value = readTheme()
        render()
        sysListener = () => {
            if (mode.value === 'auto') render()
        }
        if (sysDark.addEventListener) sysDark.addEventListener('change', sysListener)
    }

    function cycle() {
        const i = THEME_MODES.indexOf(mode.value)
        mode.value = THEME_MODES[(i + 1) % THEME_MODES.length]
        writeTheme(mode.value)
        render()
    }

    return {mode, icon, label, init, cycle}
}