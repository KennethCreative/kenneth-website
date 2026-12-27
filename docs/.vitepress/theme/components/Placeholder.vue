<script setup lang="ts">
import {computed} from 'vue'

const props = defineProps<{
  variant?: string
  svg?: string
  viewBox?: string
  ratio?: string
}>()

const style = computed(() => props.ratio ? {aspectRatio: props.ratio} : {})
</script>

<template>
  <div class="ph" :class="variant" :style="style">
    <svg v-if="svg" :viewBox="viewBox || '0 0 400 210'" preserveAspectRatio="none" v-html="svg"></svg>
    <slot/>
  </div>
</template>