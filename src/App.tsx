import { useEffect, useRef, useState } from 'react'
import { Bookmark, Menu, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Brand, EmptyState, ExternalLink, sources } from './components'
import { CvPage } from './CvPage'
import { blankProfile } from './profile'
import type { WeeklySlot } from './matching'
import { applicationPrefix, readApplications, readSaved, savedKey, writeStorage, type Application } from './demoState'
import { Home } from './Home'
import { ApplicationsPage, Confirmation, JobDetails } from './JobPages'
import { JobsPage } from './JobsPage'
import { jobs } from './jobs'

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/cv', label: 'My CV' },
  { to: '/applications', label: 'My Applications' },
]

export function App() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [menu, setMenu] = useState(false)
  const [compactHeader, setCompactHeader] = useState(false)
  const [saved, setSaved] = useState(readSaved)
  const [applications, setApplications] = useState(readApplications)
  const [profile, setProfile] = useState(blankProfile)
  const [availability, setAvailability] = useState<WeeklySlot[]>([])
  const main = useRef<HTMLElement>(null)
  const previousPath = useRef(pathname)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const listing = jobs.find(job => pathname === `/jobs/${job.id}`)
    const heading = listing?.title ?? navigation.find(link => link.to === pathname)?.label
      ?? (pathname.startsWith('/application-submitted/') ? 'Application Submitted' : 'Page unavailable')
    document.title = pathname === '/' ? 'StudentJob – Jobs and Internships for Kazakh students' : `${heading} | StudentJob`
    if (pathname !== previousPath.current) {
      previousPath.current = pathname
      main.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [pathname])

  useEffect(() => {
    if (!isHome) return
    let compact = window.scrollY > 48
    setCompactHeader(compact)
    function syncHeader() {
      const next = window.scrollY > (compact ? 40 : 56)
      if (next === compact) return
      compact = next
      setCompactHeader(next)
    }
    window.addEventListener('scroll', syncHeader, { passive: true })
    return () => window.removeEventListener('scroll', syncHeader)
  }, [isHome])

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === null || event.key === savedKey) setSaved(readSaved())
      if (event.key === null || event.key.startsWith(applicationPrefix)) setApplications(readApplications())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function toggleSave(id: string) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id]
    writeStorage(savedKey, next)
    setSaved(next)
  }

  function apply(id: string) {
    if (applications.some(item => item.jobId === id)) return false
    const existing = readApplications()
    if (existing.some(item => item.jobId === id)) {
      setApplications(existing)
      return false
    }
    const application: Application = { jobId: id, date: new Date().toISOString(), status: 'Pending' }
    writeStorage(applicationPrefix + id, application.date)
    setApplications(previous => previous.some(item => item.jobId === id) ? previous : [application, ...previous])
    return true
  }

  return (
    <>
      <button className="skip-link" type="button" onClick={() => main.current?.focus()}>Skip to content</button>
      <header className={isHome ? `site-header site-header--home${compactHeader ? ' site-header--compact' : ''}` : 'site-header'} onKeyDown={event => {
        if (menu && event.key === 'Escape') {
          setMenu(false)
          menuButton.current?.focus()
        }
      }}>
        <div className="page-width header-inner">
          <Brand onClick={() => setMenu(false)} />
          <button className="menu-toggle" type="button" aria-expanded={menu} aria-controls="main-navigation"
            aria-label={menu ? 'Close menu' : 'Open menu'} ref={menuButton} onClick={() => setMenu(value => !value)}>
            {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav id="main-navigation" aria-label="Main navigation" className={menu ? 'main-navigation is-open' : 'main-navigation'}>
            {navigation.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMenu(false)}>{item.label}</NavLink>)}
          </nav>
          <Link className={isHome ? 'header-cta header-cta--saved' : 'header-cta'} to={isHome ? '/jobs?view=saved' : '/jobs'} onClick={() => setMenu(false)}>
            {isHome && <Bookmark size={16} strokeWidth={1.75} aria-hidden="true" />}
            {isHome ? 'Saved jobs' : 'Find a Job'}
          </Link>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} ref={main}>
        <Routes key={pathname}>
          <Route path="/" element={<Home saved={saved} onSave={toggleSave} />} />
          <Route path="/jobs" element={<JobsPage saved={saved} onSave={toggleSave} profile={profile} availability={availability} onAvailabilityChange={setAvailability} />} />
          <Route path="/jobs/:id" element={<JobDetails saved={saved} onSave={toggleSave} applications={applications} onApply={apply} availability={availability} />} />
          <Route path="/cv" element={<CvPage profile={profile} onChange={setProfile} availability={availability} onAvailabilityChange={setAvailability} />} />
          <Route path="/applications" element={<ApplicationsPage applications={applications} />} />
          <Route path="/application-submitted/:id" element={<Confirmation applications={applications} />} />
          <Route path="*" element={<div className="page-width inner-page"><EmptyState title="Page unavailable"><Link className="button button--primary" to="/">Go home</Link></EmptyState></div>} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-intro">
            <p>Jobs and internships for<br />students in Kazakhstan.</p>
            <small>An SDU University startup project</small>
          </div>
          <nav aria-label="Footer navigation">
            <p>StudentJob</p>
            {navigation.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </nav>
          <div className="footer-project">
            <p>Project</p>
            <ExternalLink href={sources.sdg}>UN Goal 8</ExternalLink>
            <ExternalLink href={sources.enrollment}>Enrollment data</ExternalLink>
            <ExternalLink href={sources.survey}>Work and study survey</ExternalLink>
          </div>
          <div className="footer-wordmark" aria-hidden="true">Student<span>Job</span></div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} StudentJob</span><span>Sample vacancies and simulated applications</span></div>
        </div>
      </footer>
    </>
  )
}
