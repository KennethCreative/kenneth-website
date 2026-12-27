<!-- 粒子效果组件 -->
<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref} from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)
let cleanup: (() => void) | null = null

async function initParticles(cv: HTMLCanvasElement): Promise<() => void> {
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

onMounted(async () => {
  if (!canvas.value) return
  try {
    cleanup = await initParticles(canvas.value)
  } catch (e) {
  }
})

onBeforeUnmount(() => {
  if (cleanup) {
    cleanup()
    cleanup = null
  }
})
</script>

<template>
  <canvas id="hero-canvas" ref="canvas"></canvas>
</template>