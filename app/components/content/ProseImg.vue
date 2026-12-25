<script setup lang="ts">
defineProps<{
  src: string
  alt?: string
  width?: string | number
  height?: string | number
}>()
</script>

<template>
  <div class="prose-img">
    <img :src="src" :alt="alt" :width="width" :height="height">
  </div>
</template>

<style scoped>
.prose-img {
  margin:0;
}
.prose-img img {
  display: block;
  max-width: 100%;
  height: auto;
}
</style>