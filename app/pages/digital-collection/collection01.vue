<script setup lang="ts">
import json from '@/assets/json/digital-collection/collection01.json'

const title = ref('新三十六歌仙画帖')
useSeoMeta({
  title: title.value,
  description:
    '本画帖の「新三十六歌仙」は後鳥羽院 (1180-1239) が撰んだといわれる歌仙を描き、表に絵色紙、裏に詞色紙を貼付しています。「新三十六歌仙」は「三十六歌仙」との対比の上で重要な作品であり、また後鳥羽院の問題、鎌倉歌人の後代の受容など、多くの研究課題を有した作品です。',
})

const titleLogo = '/images/digital-collection/collection01/title-logo.gif'
const topImage = '/images/digital-collection/collection01/01.jpg'
const topImageCaptions = [
  '狩野洞雲（狩野益信・1625-1694）画',
  '絹本金銀泥彩色画',
  '本紙　たて 31.7cm　よこ 24.6cm',
  '折帖装 箱入',
]
const commentary = [
  '歌仙絵とは和歌に秀でた歌人の画像で、普通歌人の肖像にその歌の一首を、ときに略伝を添えたものを指します。鎌倉時代から江戸時代に非常に流行し、藤原公任 (966-1041) 撰の「三十六人撰」所収歌人を称した「三十六歌仙」をはじまりとする種々の歌仙絵が制作されました。歌仙絵は和歌文学、日本美術、また、装束や色彩といった日本文化全般にわたる古典文化研究を深める上で、貴重な資料のひとつといえます。',
  '本画帖の「新三十六歌仙」は後鳥羽院 (1180-1239) が撰んだといわれる歌仙を描き、表に絵色紙、裏に詞色紙を貼付しています。「新三十六歌仙」は「三十六歌仙」との対比の上で重要な作品であり、また後鳥羽院の問題、鎌倉歌人の後代の受容など、多くの研究課題を有した作品です。',
  '作者の狩野洞雲は本名益信、 11 歳で狩野探幽の養子となるが、探幽に実子が誕生したため離別し、駿河台狩野家を興します。徳川家光に寵遇され、功績を積んだものに贈られる位階の一つである法眼（ホウゲン）に叙せられました。',
]
const commentary2 = [
  'フェリス女学院大学蔵『新三十六歌仙画帖』翻字',
  '仮名遣い・漢字など、原文のまま翻字しました。清濁は、私意により、適宜施しました。',
  '翻字は、フェリス女学院大学大学院学生、伊東真希・高橋由華・土橋由佳子・長屋夢奈・縄手聖子・武藤麗が行ないました。',
]
const breadcrumbs = [
  {
    title: '電子コレクション',
    disabled: false,
    href: '/digital-collection',
  },
  {
    title: '新三十六歌仙画帖',
    disabled: true,
    href: '/digital-collection/collection01',
  },
]

const images = computed(() => {
  return json.map((value) => {
    return {
      src: value.src,
      title: value.caption,
      alt: value.caption,
      num: value.num,
      prepend: value.alt,
      append: value.lr + '　' + value.poem,
    }
  })
})
</script>

<template>
  <VContainer>
    <VRow density="compact">
      <VCol cols="12">
        <PartsNavBreadcrumbs
          :items="breadcrumbs"
        />
      </VCol>
      <VCol cols="12">
        <VCard class="d-md-flex flex-no-wrap justify-space-between">
          <VContainer>
            <VRow>
              <VCol
                cols="12"
                sm="8"
              >
                <VCardTitle>
                  <VImg
                    :src="titleLogo"
                    :alt="title"
                    class="titleLogo"
                    max-width="322"
                  />
                </VCardTitle>
                <VCardText>
                  <p
                    v-for="(text, i) in commentary"
                    :key="i"
                    class="mb-4"
                  >
                    {{ text }}
                  </p>
                </VCardText>
              </VCol>
              <VCol
                cols="12"
                sm="4"
              >
                <VCardText>
                  <VImg
                    :max-width="220"
                    :src="topImage"
                    cover
                    class="bg-grey-lighten-3"
                  />
                  <p
                    v-for="(caption, j) in topImageCaptions"
                    :key="j"
                    class="text-caption"
                  >
                    {{ caption }}
                  </p>
                </VCardText>
              </VCol>
            </VRow>
          </VContainer>
        </VCard>
      </VCol>
      <VCol cols="12">
        <VAlert
          variant="outlined"
          type="success"
        >
          <p
            v-for="(text, k) in commentary2"
            :key="k"
            class="honzi"
          >
            {{ text }}
          </p>
        </VAlert>
      </VCol>
      <VCol>
        <TemplatesListImage :images="images" />
      </VCol>
    </VRow>
  </VContainer>
</template>

<style scoped>
.caption {
  margin: 0;
}
.titleLogo {
  max-width: 100%;
}
.honzi {
  margin: 0;
}
.hidden {
  visibility: hidden;
}
</style>
