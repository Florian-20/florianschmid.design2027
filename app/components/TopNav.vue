<template>
    <div id="TopNav" ref="nav">
      <h3>Florian Schmid</h3>
      <span></span>
      <NuxtLink class="link" :class="tone" to="/">&larr; Projects</NuxtLink>
      <NuxtLink :class="tone" to="/about">About</NuxtLink>
      <div id="modeswitch" @click="$emit('switch-mode')">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 57.89">
          <g id="Ebene_2" data-name="Ebene 2">
          <g id="Switch">
          <rect id="Light" width="39" height="39" style="fill: #f5f5f5"/>
          <rect id="Dark" x="39" width="40" height="40"/>
          <path id="D" data-name="Dark" d="M69.5,19c0,7.9-5.09,9.18-10,9.18H52.76V9.87h6.76C64.41,9.87,69.5,11.14,69.5,19Zm-4.16,0c0-5.25-2.57-5.51-5.82-5.51h-2.6v11h2.6C62.77,24.56,65.34,24.3,65.34,19Z" style="fill:#f5f5f5"/>
          <path id="L" data-name="Light" d="M13.67,26.27V9.87h4.16v15l8.92-.26V28.2l-10.84.26A2,2,0,0,1,13.67,26.27Z" style="fill:#151515"/>
          <g id="Edge"><path d="M79,1V39H1V1H79m1-1H0V40H80V0Z" style="fill: var(--dark)"/></g>
          <path id="State" d="M14.16,53A4.74,4.74,0,0,1,19,48.15a4.87,4.87,0,0,1,0,9.74A4.74,4.74,0,0,1,14.16,53Zm7.22,0A2.35,2.35,0,1,0,19,55.37,2.3,2.3,0,0,0,21.38,53Z" style="fill:var(--dark)"/>
          </g></g>
        </svg>
      </div>
    </div>
</template>

<script setup>
const route = useRoute()
const nav = ref(null)

// Shared by both links: 'light' text, 'dark' text or '' (normal colour)
const tone = ref('')

// Tiny copy of each image, so reading its brightness is cheap
const thumbs = new WeakMap()

const getThumb = (img) => {
  if (!img.complete || !img.naturalWidth) return null
  const cached = thumbs.get(img)
  if (cached?.src === img.currentSrc) return cached

  const w = 96
  const h = Math.max(1, Math.round(w * img.naturalHeight / img.naturalWidth))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const context = canvas.getContext('2d')
  context.drawImage(img, 0, 0, w, h)
  const thumb = { src: img.currentSrc, w, h, data: context.getImageData(0, 0, w, h).data }
  thumbs.set(img, thumb)
  return thumb
}

// Average brightness (0-255) of the image area behind a link
const brightnessBehind = (rect, img) => {
  const thumb = getThumb(img)
  if (!thumb) return null
  const box = img.getBoundingClientRect()
  const toX = x => Math.min(thumb.w - 1, Math.max(0, Math.floor((x - box.left) / box.width * thumb.w)))
  const toY = y => Math.min(thumb.h - 1, Math.max(0, Math.floor((y - box.top) / box.height * thumb.h)))

  let sum = 0
  let count = 0
  for (let y = toY(rect.top); y <= toY(rect.bottom); y++) {
    for (let x = toX(rect.left); x <= toX(rect.right); x++) {
      const i = (y * thumb.w + x) * 4
      sum += 0.299 * thumb.data[i] + 0.587 * thumb.data[i + 1] + 0.114 * thumb.data[i + 2]
      count++
    }
  }
  return sum / count
}

// Brightness behind one link, null if there is no image
const brightnessFor = (link) => {
  const rect = link.getBoundingClientRect()
  const behind = document
    .elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)
    .find(el => el.matches('.projectContent img, .projectContent iframe'))

  // Nothing behind the link, or the images have not slid in yet
  if (!behind || getComputedStyle(behind.closest('.projectContent')).opacity < 0.5) return null
  // The content of a Vimeo video cannot be read, count it as dark
  if (behind.tagName === 'IFRAME') return 0
  return brightnessBehind(rect, behind)
}

const update = () => {
  // Only on project pages
  if (!route.path.startsWith('/projects/')) {
    tone.value = ''
    return
  }
  const values = [...(nav.value?.querySelectorAll('a') ?? [])]
    .map(brightnessFor)
    .filter(value => value !== null)

  if (!values.length) {
    tone.value = ''
    return
  }
  // Average of both links, so they always have the same colour
  const brightness = values.reduce((sum, value) => sum + value, 0) / values.length
  // Small tolerance, so the colour does not flicker around the limit
  const limit = tone.value === 'light' ? 128 : 112
  tone.value = brightness < limit ? 'light' : 'dark'
}

let timer
onMounted(() => {
  update()
  // Also catches slide-in, loading images and page changes
  timer = setInterval(update, 150)
  window.addEventListener('scroll', update, { passive: true })
})
onUnmounted(() => {
  clearInterval(timer)
  window.removeEventListener('scroll', update)
})
</script>

<style lang="scss" scoped>

#TopNav {
  background-color: none;
  position: fixed;
  padding: 2rem;
  display: flex;
  left: 0;
  right: 0;
  z-index: 1000;
  align-items: flex-start;
  height: 2rem;
  span {
    flex-grow: 1;
  }
  a {
    margin-left: 3rem;
    font-weight: bold;
    transition: color .2s;
    &.router-link-exact-active {
      text-decoration: underline;
    }
    &.light { color: #f5f5f5; }
    &.dark { color: #151515; }
  }
}

#modeswitch {
  height: 50px;
  width: 70px;
  margin-left: 3rem;
  cursor: pointer;
}

</style>