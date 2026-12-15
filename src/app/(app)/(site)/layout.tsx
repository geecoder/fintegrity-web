import type { ReactNode } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import MotionObserver from '@/components/motion/MotionObserver'

/**
 * Marketing site shell: navigation, footer and the site-wide scroll reveal.
 * Lives in the (site) route group so the chrome-less landing pages never inherit it.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="fg-skip-link">Skip to content</a>
      <Nav />
      <main id="main-content">{children}</main>
      <Footer />
      <MotionObserver />
    </>
  )
}
