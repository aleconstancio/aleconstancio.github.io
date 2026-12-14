import { en } from './en'
import { pt } from './pt'
import type { Lang, SiteCopy } from './types'

export * from './profile'
export * from './types'

export const site: Record<Lang, SiteCopy> = { pt, en }
