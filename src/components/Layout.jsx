import { useEffect } from 'react'
import { useLocation, useNavigationType, useOutlet } from 'react-router-dom'
import { LazyMotion, domAnimation, MotionConfig, m as M } from 'motion/react'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const navigation = useNavigationType()
  const outlet = useOutlet()
  const isHome = pathname === '/'
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else if (navigation !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, navigation])

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className={`relative isolate flex min-h-screen flex-col bg-canvas text-ink ${isHome ? 'home-theme' : ''}`}>
          {(pathname === '/web' || pathname === '/web/') && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[590px] bg-[radial-gradient(ellipse_at_top_left,#5b21b644,transparent_62%),radial-gradient(ellipse_at_top_right,#24144890,transparent_60%)]" />}
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-highlight focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
            <M.div key={pathname} initial={{ opacity: 0.78, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>{outlet}</M.div>
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
