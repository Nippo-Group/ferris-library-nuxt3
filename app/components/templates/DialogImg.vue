<script setup lang="ts">
import { useVisible } from '@/composables/common/useVisible'
import { iconMap } from '@/utils/icons'

export type Img = {
  src: string
  width: string
  height: string
  alt: string
  caption?: string
}

defineProps<Img>()

const { visible, show, dismiss } = useVisible()
</script>

<template>
  <VCard
    link
    @click="show()"
  >
    <VImg
      :src
      class="bg-grey-lighten-5"
      height="150"
    />
    <p class="text-center text-grey-darken-2">
      {{ caption }}
    </p>
  </VCard>
  <VDialog
    v-model="visible"
    @click="dismiss"
  >
    <div class="d-flex justify-center">
      <VCard>
        <VToolbar
          density="compact"
          color="white"
        >
          <VToolbarTitle v-if="caption">
            {{ caption }}
          </VToolbarTitle>
          <VSpacer />
          <VBtn
            icon
            color="black"
            density="compact"
            @click="dismiss"
          >
            <VIcon :icon="iconMap['close']" />
          </VBtn>
        </VToolbar>
        <VImg
          :src
          :width
          :height
          :alt
          @click.stop
        />
      </VCard>
    </div>
  </VDialog>
</template>
