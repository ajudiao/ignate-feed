import { formatDistanceToNow } from 'date-fns'
import { pt } from 'date-fns/locale'

export function formatDateToNow(date) {
  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
    locale: pt,
  })
}