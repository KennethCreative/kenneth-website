<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref} from 'vue'

const LINES = [
  '// nebula · local-first note',
  'export function merge(a: Note, b: Note) {',
  '  const doc = new CRDT(a, b)',
  '  while (hasConflict(doc)) {',
  '    resolve(doc)',
  '  }',
  '  return doc.snapshot()',
  '}',
]

const code = ref('')
let timer: ReturnType<typeof setTimeout> | null = null

onMounted(() => {
  const full = LINES.join('\n')
  let i = 0
  const tick = () => {
    i++
    code.value = full.slice(0, i)
    if (i < full.length) {
      timer = setTimeout(tick, 26)
    } else {
      // 整段停留后清空重打
      timer = setTimeout(() => {
        code.value = ''
        i = 0
        timer = setTimeout(tick, 600)
      }, 4000)
    }
  }
  timer = setTimeout(tick, 600)
})

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <div class="code-card">
    <div class="code-card-bar">
      <span class="cc-dots"><i></i><i></i><i></i></span>
      <span class="cc-file">sync.ts</span>
      <span class="cc-lang">TypeScript</span>
    </div>
    <pre class="cc-body"><code>{{ code }}</code><span class="cc-cursor"></span></pre>
  </div>
</template>