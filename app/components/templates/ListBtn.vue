<script setup lang="ts">
import { iconMap } from '@/utils/icons'

type List = {
  name?: string
  href?: string
  push?: string
  openInNew?: boolean
  comment?: string
}
defineProps<{
  list: List[]
}>()
</script>

<template>
  <ul class="link-list">
    <li
      v-for="(item, index) in list"
      :key="'item' + index"
    >
      <VBtn
        v-if="item.name"
        class="text-none"
        color="primary"
        :to="item.push"
        :href="item.href"
        :target="item.href ? '_blank' : '_self'"
        variant="tonal"
      >
        {{ item.name }}
        <VIcon
          v-show="item.openInNew"
          end
          :icon="iconMap['openInNew']"
        />
      </VBtn>
      <p class="text-grey">
        {{ item.comment }}
      </p>
    </li>
  </ul>
</template>

<style scoped>
.link-list {
  list-style: none;
  padding-left: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
