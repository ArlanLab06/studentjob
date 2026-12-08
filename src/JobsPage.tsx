import { useState } from 'react'
import { Bookmark, CalendarClock, Search, SlidersHorizontal, Sparkles } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { EmptyState, JobCard, JobInformation, JobLogo, SampleBadge, SaveButton, Select } from './components'
import {
  cities, defaultFilters, filterJobs, jobs, jobTypes, matchesAvailability, payLimits, recommendJobs, salary, schedules,
  type Availability, type City, type Filters, type JobType, type PayUnit,
} from './jobs'

const views = [
  { id: 'all', label: 'All jobs' },
  { id: 'saved', label: 'Saved jobs', Icon: Bookmark },
  { id: 'recommended', label: 'Recommended', Icon: Sparkles },
] as const

export function JobsPage({ saved, onSave }: { saved: string[]; onSave: (id: string) => void }) {
  const [params, setParams] = useSearchParams()
  const view = views.find(item => item.id === params.get('view'))?.id ?? 'all'
  const [filters, setFilters] = useState<Filters>(defaultFilters)
  const [availability, setAvailability] = useState<Availability[]>([])
  const [onlyMatches, setOnlyMatches] = useState(false)
  const [selectedId, setSelectedId] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const pool = view === 'saved' ? jobs.filter(job => saved.includes(job.id)) : jobs
  const matches = filterJobs(pool, filters).filter(job => !onlyMatches || matchesAvailability(job, availability))
  const results = view === 'recommended' ? recommendJobs(matches, availability, filters.type, filters.city) : matches
  const selected = results.find(job => job.id === selectedId) ?? results[0]
  const activeFilters = Boolean(filters.query || filters.city || filters.type || filters.schedule || filters.unit || filters.entry || availability.length)
  const matchCount = jobs.filter(job => matchesAvailability(job, availability)).length

  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters(current => ({ ...current, [key]: value }))
  }

  function reset() {
    setFilters(defaultFilters)
    setAvailability([])
    setOnlyMatches(false)
  }

  function pickAvailability(slot: Availability) {
    const next = availability.includes(slot) ? availability.filter(item => item !== slot) : [...availability, slot]
    setAvailability(next)
    if (!next.length) setOnlyMatches(false)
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
        <div><h2>Schedule matching</h2><p>{availability.length ? `${matchCount} of ${jobs.length} sample jobs match your availability.` : 'When are you free to work?'}</p></div>
        <div className="availability-options" aria-label="My availability">
          {schedules.map(option => <button type="button" key={option} className="availability-chip"
            aria-pressed={availability.includes(option)} onClick={() => pickAvailability(option)}>{option === 'Evening' ? 'Evenings' : 'Weekends'}</button>)}
          {availability.length > 0 && <label className="check-label"><input type="checkbox" checked={onlyMatches}
            onChange={event => setOnlyMatches(event.target.checked)} />Matches only</label>}
        </div>
      </div>

      <div className="results-heading">
        <p aria-live="polite" aria-atomic="true"><strong>{results.length}</strong> {results.length === 1 ? 'vacancy' : 'vacancies'}</p>
        {view === 'recommended' && <span>Ranked by your filters and availability</span>}
      </div>

      {selected ? (
        <div className="job-split">
          <div className="job-list" aria-label="Vacancies">
            {results.map(job => <JobCard key={job.id} job={job} saved={saved.includes(job.id)} onSave={onSave}
              selected={selected.id === job.id} onSelect={() => setSelectedId(job.id)} />)}
          </div>
          <article className="job-preview panel" aria-label="Selected vacancy">
            <JobLogo job={selected} />
            <div className="job-title-row">
              <div><h2>{selected.title}</h2><p>{selected.company} <span aria-hidden="true">·</span> {selected.type}</p></div>
              <SampleBadge />
            </div>
            <div className="form-actions">
              <Link className="button button--primary" to={`/jobs/${selected.id}`}>View full details</Link>
              <SaveButton job={selected} saved={saved.includes(selected.id)} onSave={onSave} withLabel />
            </div>
            <JobInformation job={selected} />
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
