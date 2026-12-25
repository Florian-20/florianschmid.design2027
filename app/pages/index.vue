<template>
  <main ref="page" class="indexPage" :class="{ intro: playIntro }">
    <h1 id="topTitle">Projects</h1>
    <div id="projectContainer">
    <NuxtLink v-for="project in projects" :key="project.path" :to="project.path" class="workItems">
      <ProjectComponent :project="project" :darkmode="darkmode"/>
    </NuxtLink>
    </div>
  </main>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import ProjectComponent from '~/components/ProjectComponent.vue';

const { data: projects } = await useAsyncData('projects', async () => {
  const list = await queryCollection('projects').order('stem', 'ASC').all()
  return list.map((p, i) => ({ ...p, number: i + 1 }))
})

const darkmode = useState('darkmode')
const loading = useState<boolean>('loading')

// Intro only plays on the first visit, not when coming back from a project
const playIntro = loading.value

const page = ref<HTMLElement | null>(null)
let ctx: gsap.Context | undefined

onMounted(() => {
  if (!playIntro || !page.value) return

  ctx = gsap.context(() => {
    gsap.timeline()
      .fromTo('#topTitle',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'circ.out', clearProps: 'transform' }
      )
      .fromTo('#projectContainer',
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'circ.out', delay: 0.4 }
      )
  }, page.value)
})

onUnmounted(() => ctx?.revert())

</script>

<style lang="scss" scoped> 


.intro #topTitle,
.intro #projectContainer {
  opacity: 0;
}

#topTitle {
  margin-top: 8rem;
}

.indexPage {
  top: 6rem;
  display: flex;
  width: 100%;
  height: auto;
  flex-direction: column;
}

#projectContainer {
  margin-left: 1.5rem;
  margin-right: 1.5rem;
  margin-top: 5vh;
  width: auto;
  height: auto;
  display: flex;
  flex-wrap: wrap;
  border-radius: 10px;
}

.workItems {
  height: auto;
  flex: 1 1 0px;
  width: auto;
  min-width: 375px;
  background-color: none;
}

</style>