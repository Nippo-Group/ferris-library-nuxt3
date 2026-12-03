<script setup lang="ts">
import { useConfirmDL } from '@/composables/common/useConfirmDL'
import { iconMap } from '@/utils/icons'

const { visible, fileName, fileType, fileUrl, dismiss } = useConfirmDL()
</script>

<template>
  <VSnackbar
    v-model="visible"
    min-height="68"
  >
    {{ fileType }}ファイルを開きますか？<br>
    {{ fileName }}
    <template #actions>
      <VBtn
        class="mx-3"
        :href="fileUrl"
        target="_blank"
      >
        はい
        <VIcon
          :icon="iconMap['download']"
          end
        />
      </VBtn>
      <VBtn
        icon
        @click="dismiss"
      >
        <VIcon :icon="iconMap['close']" />
      </VBtn>
    </template>
  </VSnackbar>
</template>
