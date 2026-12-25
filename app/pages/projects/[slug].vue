<template>
  <main v-if="project" ref="page" class="projectPage">
    <div class="staticSide">
      <h2 class="slidein">{{ project.title }}</h2>
      <p class="slidein">{{ project.description }}</p>
      <nav v-if="previous && next" class="projectNav slidein" aria-label="Projects">
        <NuxtLink :to="previous.path" :aria-label="`Previous: ${previous.title}`">&larr; Previous</NuxtLink>
        <NuxtLink :to="next.path" :aria-label="`Next: ${next.title}`">Next &rarr;</NuxtLink>
      </nav>
    </div>
    <div class="projectContent slidein">
      <ContentRenderer :value="project" />
    </div>
  </main>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'

const route = useRoute()

const { data: project } = await useAsyncData(route.path, () =>
  queryCollection('projects').path(route.path).first()
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

// Same order as on the main page, loops around at both ends
const { data: allProjects } = await useAsyncData('project-nav', () =>
  queryCollection('projects').order('stem', 'ASC').select('path', 'title').all()
)

const neighbour = (step: number) => {
  const list = allProjects.value ?? []
  const index = list.findIndex(p => p.path === project.value?.path)
  if (index === -1 || list.length < 2) return null
  return list[(index + step + list.length) % list.length]
}

const previous = computed(() => neighbour(-1))
const next = computed(() => neighbour(1))

const page = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  if (!page.value) return

  // Only animates .slidein elements inside this page
  ctx = gsap.context(() => {
    gsap.fromTo('.slidein',
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.7,
        // Title and images first, then description, then buttons
        stagger: (_i: number, el: Element) => (el.matches('.projectNav') ? 0.5 : el.matches('p') ? 0.25 : 0),
        ease: 'circ.out',
        clearProps: 'transform',
      }
    )
  }, page.value)
})

onUnmounted(() => ctx?.revert())
</script>

<style lang="scss" scoped>

/* Hidden from the first paint, GSAP fades it in */
.slidein {
  opacity: 0;
}

.projectPage {
  width: 100%;
  height:auto;
  display: flex;
  align-content: flex-end;
}

/* Uniform background behind the whole page, also before the images slide in.
   Sits below everything, so navigation and grain stay on top. */
.projectPage::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  background-color: var(--light);
  pointer-events: none;
}

.staticSide {
  background-color: var(--light);
  top: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  position: fixed;
  overflow-wrap: anywhere;
  width: 33%;
  padding: 6rem 2rem 2rem 2rem;
  box-sizing: border-box;
}

.staticSide :deep(p){
  word-wrap: break-word;
}

.projectNav {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: .5rem;
  margin-top: auto;
}

.projectNav a {
  border: solid 1pt var(--dark);
  padding: .25rem .5rem .25rem .5rem;
  border-radius: 1rem;
}

.projectNav a:hover {
  background-color: var(--dark);
  color: var(--light);
}

.projectContent {
  position: absolute;
  left: 33%;
  height: auto;
  right: 0;
  top: 0;
  overflow: hidden;
  padding: 0;
  margin: 0;
}

.projectContent :deep(img) { max-width: 100%; }



</style>