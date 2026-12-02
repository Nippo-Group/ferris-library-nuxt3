import type { MicroCMSImage, MicroCMSListContent } from 'microcms-js-sdk'

type PlaceToExhibit = {
  fieldId: string
  placeToExhibit: string
}

export type Exhibition = {
  id: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  revisedAt: string
  title: string
  date: string
  eyecatch?: MicroCMSImage
  placeToExhibit?: PlaceToExhibit
  content?: string
  category: (MicroCMSListContent & { name: string }) | null
}
