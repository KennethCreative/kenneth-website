<script setup lang="ts">
import {computed, onMounted, watch, nextTick, ref} from 'vue'
import {useRoute, withBase} from 'vitepress'

const route = useRoute()

const activePage = computed(() => {
  const p = route.path.replace(/\.html$/, '').replace(/^\/+|\/+$/g, '')
  if (!p || p === 'index') return 'home'
  return p
})

/* =========================================================
   导航项（统一管理，桌面/移动菜单共用）
   ========================================================= */
const NAV_ITEMS = [
  {key: 'home', label: '首页', path: '/home/'},
  {key: 'works', label: '作品', path: '/works/'},
  {key: 'gallery', label: '影集', path: '/gallery/'},
  {key: 'journal', label: '碎片', path: '/journal/'},
  {key: 'about', label: '关于', path: '/about/'},
]

const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

/* =========================================================
   主题切换（跟随系统 / 浅色 / 深色）
   ========================================================= */
const THEME_KEY = 'theme'
const THEME_MODES = ['auto', 'light', 'dark']
const THEME_ICONS: Record<string, string> = {
  auto: '<svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-7v2h3a1 1 0 0 1 0 2H8a1 1 0 0 1 0-2h3v-2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v11h16V5H4Z" fill="currentColor" stroke="none"/></svg>',
  light: '<svg viewBox="0 0 24 24"><path d="M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0-3a1 1 0 0 1 1 1v1a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1Zm0 16a1 1 0 0 1 1 1v1a1 1 0 0 1-2 0v-1a1 1 0 0 1 1-1ZM3 12a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1Zm15 0a1 1 0 0 1 1-1h1a1 1 0 0 1 0 2h-1a1 1 0 0 1-1-1ZM5.3 5.3a1 1 0 0 1 1.4 0l.7.7a1 1 0 1 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4Zm11.3 11.3a1 1 0 0 1 1.4 0l.7.7a1 1 0 1 1-1.4 1.4l-.7-.7a1 1 0 0 1 0-1.4ZM6.7 18.7a1 1 0 0 1 0-1.4l.7-.7a1 1 0 1 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0Zm11.3-11.3a1 1 0 0 1 0-1.4l.7-.7a1 1 0 1 1 1.4 1.4l-.7.7a1 1 0 0 1-1.4 0Z" fill="currentColor" stroke="none"/></svg>',
  dark: '<svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor" stroke="none"/></svg>'
}
const THEME_LABEL: Record<string, string> = {auto: '跟随系统', light: '浅色模式', dark: '深色模式'}

let currentMode = 'auto'
let sysDark: MediaQueryList | null = null

function readTheme() {
  try {
    const v = localStorage.getItem(THEME_KEY)
    return THEME_MODES.includes(v as string) ? (v as string) : 'auto'
  } catch (e) {
    return 'auto'
  }
}

function writeTheme(mode: string) {
  try {
    localStorage.setItem(THEME_KEY, mode)
  } catch (e) {
  }
}

function resolveTheme(mode: string) {
  return mode === 'auto' ? (sysDark && sysDark.matches ? 'dark' : 'light') : mode
}

function renderTheme(mode: string) {
  document.documentElement.setAttribute('data-theme', resolveTheme(mode))
  const btn = document.getElementById('themeBtn')
  if (btn) {
    btn.innerHTML = THEME_ICONS[mode]
    btn.setAttribute('aria-label', '切换主题（当前：' + THEME_LABEL[mode] + '）')
    btn.title = THEME_LABEL[mode]
  }
}

function onSysTheme() {
  if (currentMode === 'auto') renderTheme('auto')
}

/* =========================================================
   页面级交互（随路由切换重新初始化）
   ========================================================= */
let revealIO: IntersectionObserver | null = null
let countIO: IntersectionObserver | null = null
let threeCleanup: (() => void) | null = null
let musicAudio: HTMLAudioElement | null = null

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

function initLightbox() {
  const lb = document.querySelector('.lightbox')
  if (!lb) return
  const lbPh = lb.querySelector('.lb-ph')
  if (!lbPh) return
  document.querySelectorAll('.g-item').forEach((item) => {
    item.addEventListener('click', () => {
      const cls = (item as HTMLElement).dataset.cls || 'ph-a'
      const name = (item as HTMLElement).dataset.name || ''
      const dim = (item as HTMLElement).dataset.dim || ''
      lbPh.className = 'ph lb-ph ' + cls
      lbPh.innerHTML = '<svg viewBox="0 0 400 300" preserveAspectRatio="none"><rect width="400" height="300" fill="none"/><circle cx="200" cy="150" r="70" fill="rgba(255,255,255,.10)"/><polygon points="120,210 180,120 250,210" fill="rgba(255,255,255,.14)"/></svg>' +
          '<div class="ph-label"><div class="ph-tag">预览</div><div class="ph-name">' + name + '</div><div class="ph-dim">' + dim + '</div></div>'
      lb.classList.add('open')
    })
  })
  const close = lb.querySelector('.lb-close')
  if (close) close.addEventListener('click', () => lb.classList.remove('open'))
  lb.addEventListener('click', (e) => {
    if (e.target === lb) lb.classList.remove('open')
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') lb.classList.remove('open')
  })
}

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

async function initThree(cv: HTMLCanvasElement): Promise<(() => void) | null> {
  const THREE = await import('three')
  const parent = cv.parentElement as HTMLElement
  let w = parent.clientWidth
  let h = parent.clientHeight
  const renderer = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(w, h, false)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(60, w / h, 1, 1000)
  camera.position.z = 42

  const COUNT = 620
  const pos = new Float32Array(COUNT * 3)
  const palette = [0xff7a45, 0x7c6cf0, 0x37b8c9, 0xffffff]
  const cols = new Float32Array(COUNT * 3)
  const c = new THREE.Color()
  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 90
    pos[i * 3 + 1] = (Math.random() - 0.5) * 60
    pos[i * 3 + 2] = (Math.random() - 0.5) * 50
    c.setHex(palette[(Math.random() * palette.length) | 0])
    cols[i * 3] = c.r
    cols[i * 3 + 1] = c.g
    cols[i * 3 + 2] = c.b
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3))
  const mat = new THREE.PointsMaterial({
    size: 0.42, transparent: true, opacity: 0.85, depthWrite: false,
    vertexColors: true, blending: THREE.AdditiveBlending, sizeAttenuation: true
  })
  const points = new THREE.Points(geo, mat)
  scene.add(points)

  const ico = new THREE.Mesh(
      new THREE.IcosahedronGeometry(11, 1),
      new THREE.MeshBasicMaterial({color: 0xff7a45, wireframe: true, transparent: true, opacity: 0.12})
  )
  scene.add(ico)

  const mouse = {x: 0, y: 0}
  const onMove = (e: MouseEvent) => {
    mouse.x = (e.clientX / w - 0.5) * 2
    mouse.y = (e.clientY / h - 0.5) * 2
  }
  window.addEventListener('mousemove', onMove)

  let t = 0
  let raf = 0
  const loop = () => {
    t += 0.0016
    points.rotation.y = t * 1.1
    points.rotation.x = Math.sin(t) * 0.18
    ico.rotation.y = -t * 0.7
    ico.rotation.x = t * 0.4
    camera.position.x += (mouse.x * 6 - camera.position.x) * 0.04
    camera.position.y += (-mouse.y * 4 - camera.position.y) * 0.04
    camera.lookAt(scene.position)
    renderer.render(scene, camera)
    raf = requestAnimationFrame(loop)
  }
  loop()

  const onResize = () => {
    w = parent.clientWidth
    h = parent.clientHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h, false)
  }
  window.addEventListener('resize', onResize)

  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('resize', onResize)
  }
}

async function initThreeIfNeeded() {
  if (threeCleanup) {
    threeCleanup();
    threeCleanup = null
  }
  const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null
  if (canvas) {
    try {
      threeCleanup = await initThree(canvas)
    } catch (e) {
    }
  }
}

function initMusic() {
  const player = document.getElementById('player')
  if (!player) return
  // 释放上一个实例，避免 SPA 路由切换后重复播放
  if (musicAudio) {
    musicAudio.pause()
    musicAudio.src = ''
    musicAudio = null
  }

  const PLAYLIST = [
    {title: '茶花开了', artist: '王睿卓', src: withBase('/music/王睿卓-茶花开了.mp3'), lrc: withBase('/music/茶花开了.lrc')}
  ]

  const audio = new Audio()
  musicAudio = audio
  let cur = 0
  let lyrics: { t: number; text: string }[] = []
  let lastActive = -1

  const trackList = document.getElementById('trackList')
  const cover = document.getElementById('cover')
  const npTitle = document.getElementById('npTitle')
  const npArtist = document.getElementById('npArtist')
  const eqBtn = document.getElementById('eqBtn')
  const lyricsBox = document.getElementById('lyrics')
  const curEl = document.getElementById('cur')
  const durEl = document.getElementById('dur')
  const bar = document.getElementById('bar')
  const fill = document.getElementById('fill')
  const knob = document.getElementById('knob')
  const playBtn = document.getElementById('play')
  const playIcon = document.getElementById('playIcon')
  const prevBtn = document.getElementById('prev')
  const nextBtn = document.getElementById('next')

  function fmt(t: number) {
    if (!isFinite(t) || t < 0) t = 0
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return m + ':' + String(s).padStart(2, '0')
  }

  function parseLrc(text: string) {
    const res: { t: number; text: string }[] = []
    text.split('\n').forEach((line) => {
      const m = line.match(/\[(\d+):(\d+(?:\.\d+)?)\](.*)/)
      if (m) {
        const t = parseInt(m[1], 10) * 60 + parseFloat(m[2])
        const txt = m[3].trim()
        if (txt) res.push({t, text: txt})
      }
    })
    return res.sort((a, b) => a.t - b.t)
  }

  function renderLyrics() {
    if (!lyricsBox) return
    lyricsBox.innerHTML = lyrics.length
        ? lyrics.map((l, i) => '<div class="lrc-line" data-i="' + i + '">' + l.text + '</div>').join('')
        : '<div class="lrc-line">载入歌词…</div>'
    lastActive = -1
  }

  function highlight(time: number) {
    if (!lyricsBox || !lyrics.length) return
    let idx = -1
    for (let i = 0; i < lyrics.length; i++) {
      if (lyrics[i].t <= time) idx = i
      else break
    }
    const lines = lyricsBox.querySelectorAll('.lrc-line')
    lines.forEach((el, i) => el.classList.toggle('active', i === idx))
    if (idx !== lastActive) {
      lastActive = idx
      if (idx >= 0) {
        const activeEl = lines[idx] as HTMLElement
        const target = activeEl.offsetTop - lyricsBox.clientHeight / 2 + activeEl.offsetHeight / 2
        lyricsBox.scrollTo({top: Math.max(0, target), behavior: 'smooth'})
      }
    }
  }

  function setPlaying(p: boolean) {
    if (eqBtn) eqBtn.classList.toggle('on', p)
    if (cover) cover.classList.toggle('spin', p)
    if (playIcon) {
      playIcon.innerHTML = p
          ? '<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>'
          : '<path d="M8 5v14l11-7L8 5Z"/>'
    }
  }

  function updateProgress() {
    if (!audio.duration) return
    const p = audio.currentTime / audio.duration
    if (fill) fill.style.width = (p * 100) + '%'
    if (knob) knob.style.left = (p * 100) + '%'
    if (curEl) curEl.textContent = fmt(audio.currentTime)
  }

  function load(i: number, autoplay: boolean) {
    cur = i
    const s = PLAYLIST[i]
    if (npTitle) npTitle.textContent = s.title
    if (npArtist) npArtist.textContent = s.artist
    audio.src = s.src
    audio.load()
    lyrics = []
    renderLyrics()
    if (trackList) {
      trackList.querySelectorAll('.track').forEach((li) => {
        li.classList.toggle('active', parseInt((li as HTMLElement).dataset.i || '0', 10) === i)
      })
    }
    fetch(s.lrc).then((r) => r.text()).then((t) => {
      lyrics = parseLrc(t)
      renderLyrics()
      highlight(audio.currentTime || 0)
    }).catch(() => {
    })
    if (autoplay) {
      audio.play().catch(() => {
      })
      setPlaying(true)
    } else {
      setPlaying(false)
    }
  }

  function toggle() {
    if (!audio.src) {
      load(0, true)
      return
    }
    if (audio.paused) {
      audio.play().catch(() => {
      })
      setPlaying(true)
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  if (playBtn) playBtn.addEventListener('click', toggle)
  if (eqBtn) eqBtn.addEventListener('click', toggle)
  if (prevBtn) prevBtn.addEventListener('click', () => load((cur - 1 + PLAYLIST.length) % PLAYLIST.length, true))
  if (nextBtn) nextBtn.addEventListener('click', () => load((cur + 1) % PLAYLIST.length, true))

  if (trackList) {
    trackList.addEventListener('click', (e) => {
      const li = (e.target as HTMLElement).closest('.track')
      if (li) {
        const i = parseInt((li as HTMLElement).dataset.i || '0', 10)
        if (i !== cur) load(i, true)
      }
    })
  }

  audio.addEventListener('timeupdate', () => {
    updateProgress()
    highlight(audio.currentTime)
  })
  audio.addEventListener('loadedmetadata', () => {
    if (durEl) durEl.textContent = fmt(audio.duration)
  })
  audio.addEventListener('ended', () => load((cur + 1) % PLAYLIST.length, true))

  if (bar) {
    let dragging = false
    const seek = (clientX: number) => {
      if (!audio.duration) return
      const rect = bar.getBoundingClientRect()
      const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1)
      audio.currentTime = ratio * audio.duration
      updateProgress()
    }
    bar.addEventListener('mousedown', (e) => {
      dragging = true
      seek(e.clientX)
    })
    document.addEventListener('mousemove', (e) => {
      if (dragging) seek(e.clientX)
    })
    document.addEventListener('mouseup', () => {
      dragging = false
    })
  }

  load(0, false)
}

function initPage() {
  // 渐入观察器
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

  // 打字机
  const typeEl = document.querySelector('[data-typewriter]') as HTMLElement | null
  if (typeEl && !typeEl.dataset.typed) {
    typeEl.dataset.typed = '1'
    const phrases = (typeEl.dataset.typewriter || '').split('|')
    if (!phrases.length) return
    // 用固定元素承载文案与光标，避免直接增删匿名文本节点导致高度/位置抖动
    const text = document.createElement('span')
    text.className = 'type-text'
    const cursor = document.createElement('span')
    cursor.className = 'cursor'
    typeEl.textContent = ''
    typeEl.appendChild(text)
    typeEl.appendChild(cursor)

    let pi = 0
    let ci = phrases[0].length // 首句已完整展示，与占位文案一致
    let deleting = true        // 下一步从删除开始，避免“整句→单字”的跳变
    text.textContent = phrases[0]

    const tick = () => {
      const cur = phrases[pi]
      let delay = 78
      if (deleting) {
        ci--
        if (ci <= 0) {
          ci = 0
          deleting = false
          pi = (pi + 1) % phrases.length
          delay = 400
        } else {
          delay = 42
        }
      } else {
        ci++
        if (ci >= cur.length) {
          ci = cur.length
          deleting = true
          delay = 1600
        }
      }
      text.textContent = cur.slice(0, ci)
      setTimeout(tick, delay)
    }
    setTimeout(tick, 2000)
  }

  initThreeIfNeeded()
  initLightbox()
  initFilters()
  initCounters()
  initMusic()
}

function scrollToTop() {
  window.scrollTo({top: 0, behavior: 'smooth'})
}

let navEl: HTMLElement | null = null

function updateNavState() {
  if (!navEl) return
  // 首页顶部是深色 hero，用浅色文字；其余页面顶部为浅色背景，始终用深色文字（scrolled 态）
  const onLightPage = activePage.value !== 'home'
  if (onLightPage || window.scrollY > 40) navEl.classList.add('scrolled')
  else navEl.classList.remove('scrolled')
}

onMounted(() => {
  sysDark = window.matchMedia('(prefers-color-scheme: dark)')
  currentMode = readTheme()
  renderTheme(currentMode)

  const themeBtn = document.getElementById('themeBtn')
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const i = THEME_MODES.indexOf(currentMode)
      currentMode = THEME_MODES[(i + 1) % THEME_MODES.length]
      writeTheme(currentMode)
      renderTheme(currentMode)
    })
  }

  const onSys = () => onSysTheme()
  if (sysDark.addEventListener) sysDark.addEventListener('change', onSys)

  // 顶栏滚动态
  navEl = document.querySelector('.nav')
  const onScroll = () => updateNavState()
  updateNavState()
  window.addEventListener('scroll', onScroll, {passive: true})

  initPage()
})

watch(
    () => route.path,
    async () => {
      menuOpen.value = false
      // 离开「关于」页时暂停音乐，避免后台继续播放
      if (activePage.value !== 'about' && musicAudio && !musicAudio.paused) musicAudio.pause()
      await nextTick()
      updateNavState()
      initPage()
    }
)
</script>

<template>
  <header class="nav" id="nav">
    <div class="nav-inner">
      <a class="brand" :href="withBase('/home/')">
        <img class="brand-mark" :src="withBase('/icon/logo.png')" alt="Kenneth">
        Kenneth 的技术小站
      </a>
      <nav class="nav-links">
        <a v-for="item in NAV_ITEMS" :key="item.key" :href="withBase(item.path)" :class="{ active: activePage === item.key }">{{ item.label }}</a>
      </nav>
      <div class="nav-actions">
        <a class="icon-btn" href="https://github.com/kennethcreative" target="_blank" aria-label="GitHub">
          <svg viewBox="0 0 24 24">
            <path
                d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.09.68-.22.68-.48v-1.7c-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5.02-.35c1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
                fill="currentColor" stroke="none"/>
          </svg>
        </a>
        <button class="icon-btn" id="themeBtn" aria-label="切换主题">
          <svg viewBox="0 0 24 24">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="currentColor" stroke="none"/>
          </svg>
        </button>
        <button class="burger" id="navBurger" :class="{ open: menuOpen }" :aria-expanded="menuOpen" aria-label="打开菜单" @click="toggleMenu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-menu" :class="{ open: menuOpen }">
    <a v-for="item in NAV_ITEMS" :key="item.key" :href="withBase(item.path)" :class="{ active: activePage === item.key }" @click="menuOpen = false">{{ item.label }}</a>
  </div>

  <Content/>

  <footer class="footer">
    <div class="footer-glow"></div>
    <div class="footer-main">
      <div class="footer-brand">
        <a class="footer-logo" :href="withBase('/home/')">
          <img class="brand-mark" :src="withBase('/icon/logo.png')" alt="Kenneth">
          Kenneth 的技术小站
        </a>
        <p class="footer-desc">一个热爱编程也热爱生活的技术小站。<br>记录构建，分享思考，留下路上的光。</p>
        <div class="footer-social">
          <a href="https://github.com/kennethcreative" target="_blank" aria-label="GitHub">
            <svg viewBox="0 0 24 24">
              <path
                  d="M12 2C6.48 2 2 6.58 2 12.26c0 4.5 2.87 8.32 6.84 9.67.5.09.68-.22.68-.48v-1.7c-2.78.62-3.37-1.38-3.37-1.38-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5.02-.35c1.9-1.32 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"/>
            </svg>
          </a>
          <a href="mailto:2772645119@qq.com" aria-label="邮箱">
            <svg viewBox="0 0 24 24">
              <path
                  d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5Zm2.4 2L12 12.5 19.6 7H4.4ZM20 8.2l-7.4 5.2a1 1 0 0 1-1.2 0L4 8.2V19h16V8.2Z"/>
            </svg>
          </a>
          <a :href="withBase('/gallery/')" aria-label="影集">
            <svg viewBox="0 0 24 24">
              <path
                  d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 11.5L8 13l2.5 3 3.5-4.5L20 18.5V7H5v9.5ZM9 10.5A1.5 1.5 0 1 1 9 7.5a1.5 1.5 0 0 1 0 3Z"/>
            </svg>
          </a>
        </div>
      </div>
      <div class="footer-col">
        <h4>探索</h4>
        <a :href="withBase('/home/')">首页</a>
        <a :href="withBase('/works/')">作品</a>
        <a :href="withBase('/gallery/')">影集</a>
        <a :href="withBase('/about/')">关于</a>
      </div>
      <div class="footer-col">
        <h4>项目</h4>
        <a :href="withBase('/works/')">Nebula 笔记</a>
        <a :href="withBase('/works/')">Atlas 观测台</a>
        <a :href="withBase('/works/')">Prism 配色室</a>
      </div>
      <div class="footer-col">
        <h4>联系</h4>
        <p class="footer-cta">聊点有意思的？</p>
        <a class="footer-mail" href="mailto:2772645119@qq.com">2772645119@qq.com</a>
        <a class="footer-mail" href="#">微信：19113276204</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Kenneth · Built with VitePress & ☕</span>
      <a class="back-top" href="#" @click.prevent="scrollToTop">↑ 回到顶部</a>
    </div>
  </footer>
</template>