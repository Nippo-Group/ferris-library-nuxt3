<script setup lang="ts">
import { converterMarkdown } from '@/utils/converts'

defineProps<{
  data?: string
  markdown?: string
}>()
</script>

<template>
  <div
    class="text"
    v-html="data || converterMarkdown(markdown || '')"
  />
</template>

<style scoped>
.text::v-deep(h1) {
  font-size: 1.25rem;
  font-weight: bold;
}
.text::v-deep(h2) {
  font-size: 1.125rem;
  font-weight: bold;
  margin-top: 40px;
  padding-bottom: 4px;
  border-bottom: solid 1px #ddd;
}
.text::v-deep(h3) {
  font-size: 1rem;
  font-weight: bold;
  margin-top: 24px
}
.text::v-deep(h4) {
  font-size: 0.9375rem;
  font-weight: bold;
  margin-top: 8px
}
.text::v-deep(h5) {
  font-size: 0.875rem;
  font-weight: bold;
}
.text::v-deep(h6) {
  font-size: 0.875rem;
}
.text::v-deep(p) {
  line-height: 1.8;
  letter-spacing: 0.05em;
}
.text::v-deep(ul),
.text::v-deep(ol) {
  padding-left: 2em;
}
.text::v-deep(li) {
  line-height: 1.8;
  letter-spacing: 0.05em;
}
.text::v-deep(dt) {
  font-weight: bold;
}
.text::v-deep(dd) {
  padding-left: 1em;
}
.text::v-deep(table) {
  display: block;
  border-spacing: 0;
  overflow-x: scroll;
  white-space: nowrap;
  -webkit-overflow-scrolling: touch;
}
.text::v-deep(th),
.text::v-deep(td) {
  border: solid 1px #ddd;
  padding: 10px 5px;
}
.text::v-deep(th) {
  background-color: #eee;
}
.text::v-deep(img) {
  max-width: 100%;
  height: auto;
}
.text::v-deep(caption) {
  text-align: left;
}
</style>
