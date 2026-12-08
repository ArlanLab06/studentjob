import { ArrowLeft, BriefcaseBusiness, Check, Info } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { EmptyState, JobInformation, JobLogo, MatchSummary, SampleBadge, SaveButton, Select } from './components'
import type { Application } from './demoState'
import { jobs } from './jobs'
import { scheduleOverlap, type WeeklySlot } from './matching'

const formatDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Almaty' })

export function JobDetails({ saved, onSave, applications, onApply, availability }: {
  saved: string[]; onSave: (id: string) => void; applications: Application[]; onApply: (id: string) => boolean; availability: WeeklySlot[]
}) {
  const { id } = useParams()
  const navigate = useNavigate()
  const job = jobs.find(item => item.id === id)
  const applied = applications.some(application => application.jobId === id)

  return (
    <section className="page-width inner-page detail-page">
      <Link className="back-link" to="/jobs"><ArrowLeft size={17} aria-hidden="true" />Back to jobs</Link>
      {job ? (
        <article className="panel detail-panel">
          <JobLogo job={job} />
          <div className="job-title-row">
            <div><h1>{job.title}</h1><p>{job.company} <span aria-hidden="true">·</span> {job.type}</p></div>
            <SampleBadge />
          </div>
          <div className="form-actions">
            {applied
              ? <Link className="button button--primary" to="/applications"><Check size={19} aria-hidden="true" />View application</Link>
              : <button className="button button--primary" type="button" onClick={() => {
                  if (onApply(job.id)) navigate(`/application-submitted/${job.id}`)
                }}>Apply Now</button>}
            <SaveButton job={job} saved={saved.includes(job.id)} onSave={onSave} withLabel />
          </div>
          <p className="demo-note"><Info size={17} aria-hidden="true" />{applied ? 'You already applied to this sample vacancy.' : 'Sample vacancy. Applying creates a simulated application.'}</p>
          <MatchSummary match={{ job, overlap: scheduleOverlap(job.shifts, availability) }} detailed />
          <JobInformation job={job} />
        </article>
      ) : <EmptyState title="Vacancy unavailable"><Link className="button button--primary" to="/jobs">Browse jobs</Link></EmptyState>}
    </section>
  )
}

export function Confirmation({ applications }: { applications: Application[] }) {
  const { id } = useParams()
  const job = jobs.find(item => item.id === id)
  const submitted = applications.some(item => item.jobId === id && !item.sample)
  return (
    <section className="page-width inner-page confirmation-page">
      <div className="panel confirmation">
        <span className="confirmation-icon">{submitted ? <Check size={32} aria-hidden="true" /> : <Info size={31} aria-hidden="true" />}</span>
        {job && submitted
          ? <><h1>Thank you! Your application has been sent.</h1>
              <p>Your simulated application for <strong>{job.title}</strong> at <strong>{job.company}</strong> is pending in your dashboard. It stays in this browser.</p></>
          : <><h1>No application found</h1><p>Open a sample vacancy to practice applying.</p></>}
        <div className="form-actions">
          <Link className="button button--primary" to="/jobs">Back to jobs</Link>
          <Link className="button button--outline" to="/applications">View my applications</Link>
        </div>
      </div>
    </section>
  )
}

export function ApplicationsPage({ applications }: { applications: Application[] }) {
  const [status, setStatus] = useState('')
  const filtered = applications.filter(application => !status || application.status === status)

  return (
    <section className="page-width inner-page application-page">
      <div className="page-heading page-heading--action">
        <div><h1>My Applications</h1><p>Track your simulated applications and revisit the roles you’ve applied for.</p></div>
        <Link className="button button--primary" to="/jobs"><BriefcaseBusiness size={19} aria-hidden="true" />Find more jobs</Link>
      </div>
      <div className="panel application-panel">
        <div className="application-toolbar">
          <h2>Application history</h2>
          <Select aria-label="Application status" value={status} onChange={event => setStatus(event.target.value)}>
            <option value="">All statuses</option><option>Pending</option><option>Viewed</option>
          </Select>
        </div>
        {filtered.length ? (
          <ul className="application-list">
            {filtered.map(application => {
              const job = jobs.find(item => item.id === application.jobId)
              if (!job) return null
              return (
                <li key={application.jobId} className="application-row">
                  <div className="application-role"><JobLogo job={job} />
                    <div><h3>{job.title}</h3><p>{job.company} <SampleBadge /></p></div>
                  </div>
                  <time dateTime={application.date}>{formatDate.format(new Date(application.date))}</time>
                  <span className={`status-tag status-tag--${application.status.toLowerCase()}`}>{application.status}</span>
                  <Link className="text-button" aria-label={`View details for ${job.title}`} to={`/jobs/${job.id}`}>View details</Link>
                </li>
              )
            })}
          </ul>
        ) : <EmptyState title="No applications with this status"><button className="button button--outline" onClick={() => setStatus('')} type="button">Show all applications</button></EmptyState>}
      </div>
    </section>
  )
}
