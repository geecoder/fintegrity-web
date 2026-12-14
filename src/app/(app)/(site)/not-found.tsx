import type { Metadata } from 'next'
import NotFoundBody from '@/components/system/NotFoundBody'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return <NotFoundBody />
}
