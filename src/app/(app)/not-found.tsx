import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import NotFoundBody from '@/components/system/NotFoundBody'

export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

/** Unmatched URLs render here (outside the (site) group), so it brings its own chrome. */
export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main-content"><NotFoundBody /></main>
      <Footer />
    </>
  )
}
