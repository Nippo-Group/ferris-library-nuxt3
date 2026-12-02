import type { LinkType } from './link'
import type { FileType } from './file'

export type JournalItemLink = {
  name: string
  path: string
  type: FileType | LinkType
}

export type JournalItem = {
  id: string
  title: string
  body: string
  links: JournalItemLink[]
}
