<script setup>
import DefaultTheme, {useSidebar} from 'vitepress/theme'
import SiteFooter from './SiteFooter.vue'

const {Layout} = DefaultTheme
const {hasSidebar} = useSidebar()
</script>

<template>
  <Layout>
    <template #layout-bottom>
      <SiteFooter v-if="!hasSidebar"/>
    </template>
  </Layout>
</template>