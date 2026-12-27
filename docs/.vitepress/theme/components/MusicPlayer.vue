<script setup lang="ts">
import {computed, nextTick, onBeforeUnmount, onMounted, ref} from 'vue'
import {withBase} from 'vitepress'
import {PLAYLIST} from '../playlist'

// 歌词行
interface LyricLine {
  t: number
  text: string
}

const current = ref(0)
const lyrics = ref<LyricLine[]>([])
const activeLine = ref(-1)
const playing = ref(false)
const progress = ref(0)
const currentTime = ref('0:00')
const duration = ref('0:00')

const track = computed(() => PLAYLIST[current.value])

const lyricsBox = ref<HTMLElement | null>(null)
const barEl = ref<HTMLElement | null>(null)

// Audio 只能在浏览器环境创建，SSR 阶段没有 Audio，需延迟到 onMounted。
let audio: HTMLAudioElement | null = null
let dragging = false

function fmt(t: number) {
  if (!isFinite(t) || t < 0) t = 0
  const m = Math.floor(t / 60)
  const s = Math.floor(t % 60)
  return m + ':' + String(s).padStart(2, '0')
}

function pad2(i: number) {
  return String(i + 1).padStart(2, '0')
}

function parseLrc(text: string): LyricLine[] {
  const res: LyricLine[] = []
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

function highlight(time: number) {
  if (!lyrics.value.length) return
  let idx = -1
  for (let i = 0; i < lyrics.value.length; i++) {
    if (lyrics.value[i].t <= time) idx = i
    else break
  }
  if (idx !== activeLine.value) {
    activeLine.value = idx
    nextTick(() => {
      const box = lyricsBox.value
      const el = box ? (box.querySelector('.lrc-line.active') as HTMLElement | null) : null
      if (box && el) {
        const target = el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2
        box.scrollTo({top: Math.max(0, target), behavior: 'smooth'})
      }
    })
  }
}

function updateProgress() {
  if (!audio || !audio.duration) return
  const p = audio.currentTime / audio.duration
  progress.value = p
  currentTime.value = fmt(audio.currentTime)
}

function load(i: number, autoplay: boolean) {
  if (!audio) return
  current.value = i
  const s = PLAYLIST[i]
  audio.src = withBase(s.src)
  audio.load()
  lyrics.value = []
  activeLine.value = -1
  fetch(withBase(s.lrc)).then((r) => r.text()).then((t) => {
    lyrics.value = parseLrc(t)
    highlight(audio ? audio.currentTime : 0)
  }).catch(() => {
  })
  if (autoplay) {
    audio.play().catch(() => {
    })
    playing.value = true
  } else {
    playing.value = false
  }
}

// 切换播放状态
function toggle() {
  if (!audio) return
  if (!audio.src) {
    load(0, true)
    return
  }
  if (audio.paused) {
    audio.play().catch(() => {
    })
    playing.value = true
  } else {
    audio.pause()
    playing.value = false
  }
}

function prev() {
  load((current.value - 1 + PLAYLIST.length) % PLAYLIST.length, true)
}

function next() {
  load((current.value + 1) % PLAYLIST.length, true)
}

function select(i: number) {
  if (i !== current.value) load(i, true)
}

function seek(clientX: number) {
  if (!audio || !audio.duration || !barEl.value) return
  const rect = barEl.value.getBoundingClientRect()
  const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1)
  audio.currentTime = ratio * audio.duration
  updateProgress()
}

function onBarMouseDown(e: MouseEvent) {
  dragging = true
  seek(e.clientX)
}

function onDocMouseMove(e: MouseEvent) {
  if (dragging) seek(e.clientX)
}

function onDocMouseUp() {
  dragging = false
}

function onTimeUpdate() {
  if (!audio) return
  updateProgress()
  highlight(audio.currentTime)
}

function onLoadedMetadata() {
  if (audio) duration.value = fmt(audio.duration)
}

function onEnded() {
  load((current.value + 1) % PLAYLIST.length, true)
}

function onPlay() {
  playing.value = true
}

function onPause() {
  playing.value = false
}

onMounted(() => {
  audio = new Audio()
  audio.addEventListener('timeupdate', onTimeUpdate)
  audio.addEventListener('loadedmetadata', onLoadedMetadata)
  audio.addEventListener('ended', onEnded)
  audio.addEventListener('play', onPlay)
  audio.addEventListener('pause', onPause)
  document.addEventListener('mousemove', onDocMouseMove)
  document.addEventListener('mouseup', onDocMouseUp)
  load(0, false)
})

onBeforeUnmount(() => {
  if (audio) {
    audio.pause()
    audio.src = ''
    audio.removeEventListener('timeupdate', onTimeUpdate)
    audio.removeEventListener('loadedmetadata', onLoadedMetadata)
    audio.removeEventListener('ended', onEnded)
    audio.removeEventListener('play', onPlay)
    audio.removeEventListener('pause', onPause)
  }
  document.removeEventListener('mousemove', onDocMouseMove)
  document.removeEventListener('mouseup', onDocMouseUp)
})
</script>

<template>
  <div class="music-wrap reveal">
    <!-- 「播放器（最近在听）」面板 -->
    <div class="panel music-player">
      <div class="music-head">
        <h3>最近在听</h3>
        <p class="hint">写代码时的背景音</p>
      </div>
      <div class="np">
        <!-- 歌曲封面 -->
        <div class="cover" :class="{ spin: playing }">
          <svg viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="22" fill="rgba(255,255,255,.18)"/>
            <circle cx="40" cy="40" r="7" fill="rgba(255,255,255,.55)"/>
          </svg>
        </div>
        <div class="np-meta">
          <div class="title">{{ track.title }}</div>
          <div class="artist">{{ track.artist }}</div>
        </div>
        <button class="eq" :class="{ on: playing }" aria-label="播放/暂停" @click="toggle">
          <!-- 均衡器按钮的 4 根跳动柱 -->
          <span></span><span></span><span></span><span></span>
        </button>
      </div>
      <div class="lyrics" ref="lyricsBox">
        <div v-if="!lyrics.length" class="lrc-line">载入歌词…</div>
        <div v-for="(l, i) in lyrics" :key="i"
             class="lrc-line" :class="{ active: i === activeLine }">{{ l.text }}
        </div>
      </div>
      <div class="bars">
        <div class="time"><span>{{ currentTime }}</span><span>{{ duration }}</span></div>
        <div class="bar" ref="barEl" @mousedown="onBarMouseDown">
          <div class="fill" :style="{ width: (progress * 100) + '%' }"></div>
          <div class="knob" :style="{ left: (progress * 100) + '%' }"></div>
        </div>
      </div>
      <div class="controls">
        <button aria-label="上一首" @click="prev">
          <svg viewBox="0 0 24 24">
            <path d="M18 6v12l-9-6 9-6ZM7 6h2v12H7Z"/>
          </svg>
        </button>
        <button class="play" aria-label="播放" @click="toggle">
          <svg viewBox="0 0 24 24">
            <path v-if="playing" d="M6 5h4v14H6zM14 5h4v14h-4z"/>
            <path v-else d="M8 5v14l11-7L8 5Z"/>
          </svg>
        </button>
        <button aria-label="下一首" @click="next">
          <svg viewBox="0 0 24 24">
            <path d="M6 6l9 6-9 6V6ZM15 6h2v12h-2Z"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- 「歌单」面板 -->
    <div class="panel reveal">
      <h3>歌单</h3>
      <p class="hint">点一首开始播放</p>
      <ul class="track-list">
        <li v-for="(t, i) in PLAYLIST" :key="t.title" class="track"
            :class="{ active: i === current }" @click="select(i)">
          <span class="no">{{ pad2(i) }}</span>
          <span class="meta">
            <span class="n">{{ t.title }}</span>
            <span class="a">{{ t.artist }}</span>
          </span>
          <span class="t">{{ t.duration }}</span>
        </li>
      </ul>
      <p class="music-tip">
        再加点歌，只要在 <span class="kbd">docs/public/music/</span>
        里放同名的 <span class="kbd">.mp3</span>
        与 <span class="kbd">.lrc</span>，再在歌单元数据里加一条即可。
      </p>
    </div>
  </div>
</template>