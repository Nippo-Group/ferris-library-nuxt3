<script setup lang="ts">
import { useMultiSelected } from '@/composables/common/useMultiSelected'
import { supports } from '@/contents/supports'

const title = '障がいのある方への支援'
useSeoMeta({
  title,
  description: '障がいのある方にへの支援内容をご案内いたします。',
})

const { selectedList } = useMultiSelected<number>([0, 1])
</script>

<template>
  <VContainer>
    <VRow>
      <VCol>
        <SectionsPageHeader
          :title
        >
          <p>図書館では、障がいのある方に以下の支援を行っています。</p>
        </SectionsPageHeader>
      </VCol>
    </VRow>
    <VRow>
      <VCol cols="12">
        <VExpansionPanels
          v-model="selectedList"
          multiple
        >
          <VExpansionPanel
            v-for="(support, index) in supports"
            :key="index"
          >
            <VExpansionPanelTitle>
              <parts-title-lv2>{{ support.title }}</parts-title-lv2>
            </VExpansionPanelTitle>
            <VExpansionPanelText>
              <section
                v-for="content in support.contents"
                :key="content.title"
                class="pt-4 pb-4"
              >
                <parts-title-lv3>
                  {{ content.title }}
                </parts-title-lv3>
                <p>
                  {{ content.description }}
                </p>
              </section>
              <TemplatesListFile
                v-if="'files' in support"
                :items="support.files"
              />
            </VExpansionPanelText>
          </VExpansionPanel>
        </VExpansionPanels>
      </VCol>
    </VRow>
    <VRow>
      <VCol cols="12">
        <VAlert
          density="compact"
          type="success"
        >
          上記以外にもサポートが必要でしたら、図書館スタッフまでお申し出ください。できる限りご要望にお応えします。
        </VAlert>
      </VCol>
    </VRow>
  </VContainer>
</template>
