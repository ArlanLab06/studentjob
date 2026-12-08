import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Brand, EmptyState } from './components'
import { blankProfile, CvPage } from './CvPage'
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
  const [menu, setMenu] = useState(false)
  const [saved, setSaved] = useState(readSaved)
  const [applications, setApplications] = useState(readApplications)
  const [profile, setProfile] = useState(blankProfile)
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
      <header className="site-header" onKeyDown={event => {
        if (menu && event.key === 'Escape') {
          setMenu(false)
          menuButton.current?.focus()
        }
      }}>
        <div className="page-width header-inner">
          <div onClick={() => setMenu(false)}><Brand /></div>
          <button className="icon-button menu-toggle" type="button" aria-expanded={menu} aria-controls="main-navigation"
            aria-label={menu ? 'Close menu' : 'Open menu'} ref={menuButton} onClick={() => setMenu(value => !value)}>
            {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav id="main-navigation" aria-label="Main navigation" className={menu ? 'main-navigation is-open' : 'main-navigation'}>
            {navigation.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMenu(false)}>{item.label}</NavLink>)}
          </nav>
          <Link className="button button--primary header-cta" to="/jobs">Find a Job</Link>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} ref={main}>
        <Routes>
          <Route path="/" element={<Home saved={saved} onSave={toggleSave} />} />
          <Route path="/jobs" element={<JobsPage saved={saved} onSave={toggleSave} />} />
          <Route path="/jobs/:id" element={<JobDetails saved={saved} onSave={toggleSave} applications={applications} onApply={apply} />} />
          <Route path="/cv" element={<CvPage profile={profile} onChange={setProfile} />} />
          <Route path="/applications" element={<ApplicationsPage applications={applications} />} />
          <Route path="/application-submitted/:id" element={<Confirmation applications={applications} />} />
          <Route path="*" element={<div className="page-width inner-page"><EmptyState title="Page unavailable"><Link className="button button--primary" to="/">Go home</Link></EmptyState></div>} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <div><Brand /><p>An SDU University startup project for students in Kazakhstan.</p></div>
          <nav aria-label="Footer navigation">{navigation.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</nav>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} StudentJob</span><span>Sample vacancies and simulated applications</span></div>
        </div>
      </footer>
    </>
  )
}
