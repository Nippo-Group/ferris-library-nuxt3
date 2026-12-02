import {
  mdiAlertCircleOutline,
  mdiArrowRightCircleOutline,
  mdiBookOpenVariant,
  mdiBookSearch,
  mdiBus,
  mdiCalendarMultiselect,
  mdiCalendarToday,
  mdiChatQuestion,
  mdiCheckboxMarkedCircleOutline,
  mdiChevronDown,
  mdiChevronLeft,
  mdiChevronRight,
  mdiChevronUp,
  mdiCircleSmall,
  mdiClose,
  mdiConnection,
  mdiContentCopy,
  mdiDownload,
  mdiEmail,
  mdiFax,
  mdiFileDocumentMultipleOutline,
  mdiFileExcelOutline,
  mdiFilePdfBox,
  mdiFileWordOutline,
  mdiFormatVerticalAlignTop,
  mdiGestureTap,
  mdiHome,
  mdiInformation,
  mdiLibrary,
  mdiLibraryShelves,
  mdiMagnify,
  mdiMapMarker,
  mdiMenuDown,
  mdiMenuRight,
  mdiNewspaperVariantOutline,
  mdiOpenInNew,
  mdiPhone,
  mdiSend,
  mdiSort,
  mdiTextBoxSearchOutline,
  mdiTrain,
  mdiTranslate,
} from '@mdi/js'
import type { FileType } from '@/types/file'

export const iconMap = {
  alert: mdiAlertCircleOutline,
  alignTop: mdiFormatVerticalAlignTop,
  arrowRight: mdiArrowRightCircleOutline,
  bookOpen: mdiBookOpenVariant,
  bookSearch: mdiBookSearch,
  bus: mdiBus,
  calendarMultiselect: mdiCalendarMultiselect,
  calendarToday: mdiCalendarToday,
  checkboxMarked: mdiCheckboxMarkedCircleOutline,
  chevronDown: mdiChevronDown,
  chevronLeft: mdiChevronLeft,
  chevronRight: mdiChevronRight,
  chevronUp: mdiChevronUp,
  circle: mdiCircleSmall,
  close: mdiClose,
  connection: mdiConnection,
  copy: mdiContentCopy,
  download: mdiDownload,
  doc: mdiFileDocumentMultipleOutline,
  email: mdiEmail,
  excel: mdiFileExcelOutline,
  fax: mdiFax,
  home: mdiHome,
  info: mdiInformation,
  library: mdiLibrary,
  magnify: mdiMagnify,
  map: mdiMapMarker,
  menuDown: mdiMenuDown,
  menuRight: mdiMenuRight,
  newspaper: mdiNewspaperVariantOutline,
  openInNew: mdiOpenInNew,
  pdf: mdiFilePdfBox,
  phone: mdiPhone,
  question: mdiChatQuestion,
  send: mdiSend,
  search: mdiTextBoxSearchOutline,
  shelves: mdiLibraryShelves,
  sort: mdiSort,
  tap: mdiGestureTap,
  train: mdiTrain,
  translate: mdiTranslate,
  word: mdiFileWordOutline,
} as const

// IconMapのキー
export type IconKey = keyof typeof iconMap

/**
 * アイコンを取得するための関数
 * @param {IconKey} key iconMapのキー
 * @returns Icon
 */
export const getIcon = (key: IconKey) => {
  return iconMap[key]
}

/**
 * 開閉アイコン
 * @param {boolean} flag Falseで開く（Down）、Trueで閉まる（Up）
 * @returns Icon
 */
export const openShutIcon = (flag: boolean) => {
  return iconMap[flag ? 'chevronUp' : 'chevronDown']
}

/**
 * ファイルタイプアイコン
 */
const fileIconMap: Record<FileType, string> = {
  Other: iconMap.doc,
  Excel: iconMap.excel,
  PDF: iconMap.pdf,
  Word: iconMap.word,
} as const
export const getFileIcon = (type: FileType) => {
  return fileIconMap[type]
}
