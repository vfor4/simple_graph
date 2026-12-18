import type { TopicModule } from '../../types'
import { definition } from './definition'
import { en } from './en'
import { vi } from './vi'

export const synchronizedTopic: TopicModule = { definition, text: { en, vi } }
