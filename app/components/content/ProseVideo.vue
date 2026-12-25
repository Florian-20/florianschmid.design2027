<script setup lang="ts">
const props = withDefaults(defineProps<{
  src?: string
  url?: string
  ratio?: string
  title?: string
  autoplay?: boolean
  loop?: boolean
  muted?: boolean
  controls?: boolean
  background?: boolean
}>(), {
  src: '',
  url: '',
  ratio: '16 / 9',
  title: 'Vimeo Video',
  autoplay: true,
  loop: true,
  muted: false,
  controls: false,
  background: false,
})

const embedUrl = computed(() => {
  const raw = (props.src || props.url).trim()
  if (!raw) return ''

  let id = ''
  let hash = ''

  try {
    const u = new URL(raw)
    hash = u.searchParams.get('h') || ''
    const parts = u.pathname.split('/').filter(Boolean)
    const idx = parts.findIndex(p => /^\d+$/.test(p))
    if (idx !== -1) {
      id = parts[idx] ?? ''
      const next = parts[idx + 1]
      if (!hash && next && /^[a-z0-9]+$/i.test(next)) hash = next
    }
  }
  catch {
    // Nur eine ID übergeben, z. B. src="123456789"
    const m = raw.match(/\d{6,}/)
    if (m) id = m[0]
  }

  if (!id) return ''

  const params = new URLSearchParams({
    dnt: '1',
    title: '0',
    byline: '0',
    portrait: '0',
  })
  if (hash) params.set('h', hash)
  if (props.autoplay) params.set('autoplay', '1')
  if (props.loop) params.set('loop', '1')
  if (props.muted || props.autoplay) params.set('muted', '1') // Autoplay geht nur stumm
  if (!props.controls) params.set('controls', '0')
  if (props.background) params.set('background', '1')

  return `https://player.vimeo.com/video/${id}?${params.toString()}`
})
</script>

<template>
  <div
    v-if="embedUrl"
    class="prose-video"
    :style="{ aspectRatio: ratio }"
  >
    <iframe
      :src="embedUrl"
      :title="title"
      allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
      allowfullscreen
      loading="lazy"
    />
  </div>
</template>

<style scoped>
.prose-video {
  position: relative;
  display: block;
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
  box-sizing: border-box;
}

.prose-video iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}
</style>