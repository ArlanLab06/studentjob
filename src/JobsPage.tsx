import { useState } from 'react'
import { Bookmark, CalendarClock, Search, SlidersHorizontal } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { AvailabilityCalendar, type AvailabilityProps } from './AvailabilityCalendar'
import { EmptyState, JobCard, JobInformation, JobLogo, MatchSummary, SampleBadge, SaveButton, Select } from './components'
import {
  cities, defaultFilters, filterJobs, jobs, jobTypes, payLimits, salary, schedules,
  type Availability, type City, type Filters, type JobType, type PayUnit,
} from './jobs'
import { availabilityPresets, recommendJobs, scheduleOverlap, type JobResult } from './matching'
import { listSkills, type Profile } from './profile'

const views = [
  { id: 'all', label: 'All jobs' },
  { id: 'saved', label: 'Saved jobs', Icon: Bookmark },
  { id: 'recommended', label: 'Recommended' },
] as const

export function JobsPage({ saved, onSave, profile, availability, onAvailabilityChange }: AvailabilityProps & {
  saved: string[]; onSave: (id: string) => void; profile: Profile
}) {
  const [params, setParams] = useSearchParams()
  const view = views.find(item => item.id === params.get('view'))?.id ?? 'all'
  const [filters, setFilters] = useState<Filters>(defaultFilters)
  const [onlyMatches, setOnlyMatches] = useState(false)
  const [showAvailability, setShowAvailability] = useState(false)
  const [selectedId, setSelectedId] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const pool = view === 'saved' ? jobs.filter(job => saved.includes(job.id)) : jobs
  const scheduleResults = filterJobs(pool, filters)
    .map(job => ({ job, overlap: scheduleOverlap(job.shifts, availability) }))
  const matches = scheduleResults.filter(({ overlap }) => !onlyMatches || !availability.length || Boolean(overlap?.fullShifts))
  const skills = listSkills(profile.skills)
  const results: JobResult[] = view === 'recommended' ? recommendJobs(matches, {
    city: filters.city, type: filters.type, major: profile.major, skills,
  }) : matches
  const selected = results.find(({ job }) => job.id === selectedId) ?? results[0]
  const activeFilters = Boolean(filters.query || filters.city || filters.type || filters.schedule || filters.unit || filters.entry || (onlyMatches && availability.length))
  const matchCount = scheduleResults.filter(({ overlap }) => Boolean(overlap?.fullShifts)).length
  const hasPreferences = Boolean(profile.major.trim() || skills.length || filters.city || filters.type || availability.length)

  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters(current => ({ ...current, [key]: value }))
  }

  function reset() {
    setFilters(defaultFilters)
    setOnlyMatches(false)
  }

  function changeAvailability(slots: AvailabilityProps['availability']) {
    onAvailabilityChange(slots)
    if (!slots.length) setOnlyMatches(false)
  }

  return (
    <section className="page-width inner-page jobs-page" aria-labelledby="jobs-title">
      <div className="page-heading">
        <h1 id="jobs-title">Explore jobs</h1>
        <p>Find part-time roles and internships that fit your life as a student.</p>
      </div>

      <div className="view-tabs" aria-label="Job views">
        {views.map(item => {
          const Icon = 'Icon' in item ? item.Icon : null
          return <button key={item.id} type="button" aria-pressed={view === item.id}
            onClick={() => setParams(item.id === 'all' ? {} : { view: item.id }, { replace: true })}>
            {Icon && <Icon size={16} aria-hidden="true" />}{item.label}
            {item.id === 'saved' && saved.length > 0 && <span className="tab-count">{saved.length}</span>}
          </button>
        })}
      </div>

      <div className="filter-panel">
        <div className="search-line">
          <label className="search-field"><Search size={20} aria-hidden="true" />
            <span className="sr-only">Search jobs</span>
            <input type="search" placeholder="Search jobs or companies" value={filters.query}
              onChange={event => update('query', event.target.value)} />
          </label>
          <button className="button button--outline" type="button" aria-expanded={showFilters} aria-controls="advanced-filters"
            onClick={() => setShowFilters(value => !value)}><SlidersHorizontal size={18} aria-hidden="true" />Filters</button>
        </div>
        <div className="quick-filters">
          <Select aria-label="City" value={filters.city} onChange={event => update('city', event.target.value as City | '')}>
            <option value="">All locations</option>
            {cities.map(city => <option key={city}>{city}</option>)}
          </Select>
          <Select aria-label="Job type" value={filters.type} onChange={event => update('type', event.target.value as JobType | '')}>
            <option value="">All job types</option>
            {jobTypes.map(type => <option key={type}>{type}</option>)}
          </Select>
          <Select aria-label="Schedule" value={filters.schedule} onChange={event => update('schedule', event.target.value as Availability | '')}>
            <option value="">Any schedule</option>
            {schedules.map(schedule => <option key={schedule}>{schedule}</option>)}
          </Select>
          <label className="check-label"><input type="checkbox" checked={filters.entry} onChange={event => update('entry', event.target.checked)} />No experience required</label>
          {activeFilters && <button className="text-button reset-filters" type="button" onClick={reset}>Reset filters</button>}
        </div>
        <div className="advanced-filters" id="advanced-filters" hidden={!showFilters}>
          <div>
            <label className="field-label" htmlFor="pay-period">Pay period</label>
            <Select id="pay-period" value={filters.unit} onChange={event => {
              const unit = event.target.value as PayUnit | ''
              setFilters(current => ({ ...current, unit, min: 0, max: payLimits[unit || 'month'] }))
            }}>
              <option value="">Any pay period</option>
              <option value="month">Per month</option>
              <option value="shift">Per shift</option>
            </Select>
          </div>
          {filters.unit && (
            <fieldset className="salary-range">
              <legend>Salary range · {salary(filters.min)}–{salary(filters.max)} KZT/{filters.unit}</legend>
              <label>Minimum salary
                <input type="range" min="0" max={payLimits[filters.unit]} step={filters.unit === 'month' ? '5000' : '500'}
                  value={filters.min} onChange={event => update('min', Math.min(Number(event.target.value), filters.max))} />
              </label>
              <label>Maximum salary
                <input type="range" min="0" max={payLimits[filters.unit]} step={filters.unit === 'month' ? '5000' : '500'}
                  value={filters.max} onChange={event => update('max', Math.max(Number(event.target.value), filters.min))} />
              </label>
            </fieldset>
          )}
        </div>
      </div>

      <div className="matching-panel">
        <span className="matching-icon"><CalendarClock size={23} aria-hidden="true" /></span>
        <div>
          <h2>Schedule matching</h2>
          <p id="schedule-filter-help">{availability.length
            ? `${matchCount} of ${scheduleResults.length} vacancies have at least one full shift you can work.`
            : 'Select available hours to see which shifts fit.'}</p>
        </div>
        <div className="availability-options">
          {availabilityPresets.map(({ label, slots }) => {
            const selected = slots.every(slot => availability.includes(slot))
            return <button type="button" key={label} className="availability-chip" aria-pressed={selected}
              onClick={() => changeAvailability(selected
                ? availability.filter(slot => !slots.includes(slot))
                : [...new Set([...availability, ...slots])])}>{label}</button>
          })}
          <button className="availability-chip" type="button" aria-expanded={showAvailability} aria-controls="jobs-availability"
            onClick={() => setShowAvailability(value => !value)}>{showAvailability ? 'Hide availability' : 'Edit availability'}</button>
          <label className="check-label"><input type="checkbox" checked={onlyMatches && Boolean(availability.length)}
            disabled={!availability.length} aria-describedby="schedule-filter-help"
            onChange={event => setOnlyMatches(event.target.checked)} />Matches my schedule</label>
        </div>
      </div>
      <div id="jobs-availability" className="panel availability-panel" hidden={!showAvailability}>
        <AvailabilityCalendar availability={availability} onAvailabilityChange={changeAvailability} />
      </div>

      {view === 'recommended' && <div className="recommendation-heading">
        <h2>Recommended for you</h2>
        {hasPreferences
          ? <p>One point each for a matching skill, major, location, job type, full shift, and a role that requires no experience. The total counts your supplied information and the role’s experience requirement.</p>
          : <p>Add skills or a major in <Link className="text-button" to="/cv">My CV</Link>, or set a location, job type, or availability to see a personal match score.</p>}
      </div>}
      <div className="results-heading">
        <p aria-live="polite" aria-atomic="true"><strong>{results.length}</strong> {results.length === 1 ? 'vacancy' : 'vacancies'}</p>
      </div>

      {selected ? (
        <div className="job-split">
          <div className="job-list" aria-label="Vacancies">
            {results.map(result => <JobCard key={result.job.id} job={result.job} saved={saved.includes(result.job.id)} onSave={onSave}
              selected={selected.job.id === result.job.id} onSelect={() => setSelectedId(result.job.id)} match={result} />)}
          </div>
          <article className="job-preview panel" aria-label="Selected vacancy">
            <JobLogo job={selected.job} />
            <div className="job-title-row">
              <div><h2>{selected.job.title}</h2><p>{selected.job.company} <span aria-hidden="true">·</span> {selected.job.type}</p></div>
              <SampleBadge />
            </div>
            <div className="form-actions">
              <Link className="button button--primary" to={`/jobs/${selected.job.id}`}>View full details</Link>
              <SaveButton job={selected.job} saved={saved.includes(selected.job.id)} onSave={onSave} withLabel />
            </div>
            <MatchSummary match={selected} detailed />
            <JobInformation job={selected.job} />
          </article>
        </div>
      ) : (
        <EmptyState title={view === 'saved' && !saved.length && !activeFilters ? 'No saved jobs yet' : 'No vacancies match your filters'}>
          {view === 'saved' && !saved.length
            ? <Link className="button button--primary" to="/jobs">Browse jobs</Link>
            : <button className="button button--outline" type="button" onClick={reset}>Reset filters</button>}
        </EmptyState>
      )}
    </section>
  )
}
