import {
  ArrowUpRight, BookOpen, Bookmark, BriefcaseBusiness, CalendarDays, Camera, Check, ChevronDown,
  CircleHelp, ClipboardCheck, CodeXml, Coffee, GraduationCap, MapPin, Megaphone, MessageCircle,
  MonitorPlay, PenTool, ShoppingBag,
} from 'lucide-react'
import type { ReactNode, SelectHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { salary, type Job } from './jobs'
import { hoursRange, type JobResult } from './matching'

export const sources = {
  enrollment: 'https://stat.gov.kz/en/industries/socialstatistics/stat-edu-science-inno/publications/470854/',
  survey: 'https://hh.kz/article/33995',
  sdg: 'https://sdgs.un.org/goals/goal8',
}

const jobIcons = {
  coffee: Coffee, book: BookOpen, camera: Camera, event: Megaphone, tutor: GraduationCap,
  office: BriefcaseBusiness, design: PenTool, chat: MessageCircle, code: CodeXml, shop: ShoppingBag,
  video: MonitorPlay, check: ClipboardCheck,
}

export function Brand({ onClick }: { onClick: () => void }) {
  return (
    <Link className="brand" to="/" aria-label="StudentJob" onClick={onClick}>Student<span>Job</span></Link>
  )
}

export function JobLogo({ job }: { job: Job }) {
  const Icon = jobIcons[job.icon]
  return <span className={`job-logo job-logo--${job.icon}`}><Icon aria-hidden="true" size={23} /></span>
}

export function SampleBadge() {
  return <span className="sample-badge">Sample</span>
}

export function SaveButton({ job, saved, onSave, withLabel = false }: {
  job: Job; saved: boolean; onSave: (id: string) => void; withLabel?: boolean
}) {
  const label = saved ? 'Remove saved job' : 'Save job'
  return (
    <button type="button" className={`${withLabel ? 'button button--outline' : 'icon-button'} save-button`}
      aria-label={`${label}: ${job.title}`} aria-pressed={saved} title={label} onClick={() => onSave(job.id)}>
      <Bookmark size={19} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      {withLabel && (saved ? 'Saved' : 'Save job')}
    </button>
  )
}

export function Pay({ job }: { job: Job }) {
  return <span className="pay">{salary(job.pay)} KZT<span>/{job.unit}</span></span>
}

export function JobCard({ job, saved, onSave, selected, onSelect, match }: {
  job: Job; saved: boolean; onSave: (id: string) => void; selected?: boolean; onSelect?: () => void; match?: JobResult
}) {
  const route = `/jobs/${job.id}`
  return (
    <article className={`job-card${selected ? ' job-card--selected' : ''}${onSelect ? ' job-card--list' : ''}`}>
      <div className="job-card-top">
        <JobLogo job={job} />
        <div className="job-card-actions"><SampleBadge /><SaveButton job={job} saved={saved} onSave={onSave} /></div>
      </div>
      <h3>
        {onSelect
          ? <><button type="button" className="job-card-title desktop-job-title" onClick={onSelect} aria-pressed={selected}>{job.title}</button>
              <Link className="job-card-title mobile-job-title" to={route}>{job.title}</Link></>
          : <Link className="job-card-title" to={route}>{job.title}</Link>}
      </h3>
      <p className="job-company">{job.company}</p>
      <div className="job-card-meta">
        <span><MapPin size={15} aria-hidden="true" />{job.city}</span>
        <span><BriefcaseBusiness size={15} aria-hidden="true" />{job.type}</span>
        {job.availability.length === 1 && <span><CalendarDays size={15} aria-hidden="true" />{job.availability[0]}</span>}
      </div>
      <div className="job-card-bottom">
        <Pay job={job} />
        {job.entry && <span className="entry"><Check size={13} aria-hidden="true" />No experience</span>}
      </div>
      {match && <MatchSummary match={match} />}
    </article>
  )
}

export function MatchSummary({ match, detailed = false }: { match: JobResult; detailed?: boolean }) {
  const { overlap, recommendation } = match
  const score = recommendation && recommendation.possible > 1 ? recommendation : null
  const reasons = recommendation?.reasons ?? []
  if (!overlap && !score && !reasons.length) return null
  return (
    <div className="match-summary">
      {overlap && <p><strong>{overlap.percent}% schedule overlap</strong>
        {detailed && ` · ${overlap.available} of ${overlap.listed} listed hours covered.`}</p>}
      {score && <p><strong>{score.points} of {score.possible} match points</strong></p>}
      {reasons.length > 0 && <p>{(detailed ? reasons : reasons.slice(0, 2)).join(' ')}</p>}
    </div>
  )
}

export function Select({ children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <span className="select-wrap"><select {...props}>{children}</select><ChevronDown size={16} aria-hidden="true" /></span>
}

export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return <div className="empty-state"><CircleHelp size={35} aria-hidden="true" /><h2>{title}</h2>{children}</div>
}

export function JobInformation({ job }: { job: Job }) {
  return (
    <>
      <div className="job-facts">
        <div><MapPin size={20} aria-hidden="true" /><span>Location<strong>{job.city}</strong></span></div>
        <div><BriefcaseBusiness size={20} aria-hidden="true" /><span>Compensation<strong><Pay job={job} /></strong></span></div>
        <div><CalendarDays size={20} aria-hidden="true" /><span>Schedule<strong>{job.schedule}</strong></span></div>
      </div>
      <details className="job-hours">
        <summary>Weekly shift windows</summary>
        <ul>{job.shifts.map(shift => <li key={shift.day}>{shift.day} · {hoursRange(shift.start, shift.end)}</li>)}</ul>
        <p>Times are local to Kazakhstan.</p>
      </details>
      <div className="job-copy">
        <h2>About the role</h2>
        <p>{job.description}</p>
        <h2>Responsibilities</h2>
        <ul>{job.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
        <h2>Requirements</h2>
        <p className={job.entry ? 'entry job-entry' : 'job-entry'}>{job.entry ? 'No experience required' : 'Experience preferred'}</p>
        <ul>{job.requirements.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </>
  )
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="source-link" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={14} aria-hidden="true" /></a>
}
