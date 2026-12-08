import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Pay, SampleBadge, SaveButton, sources } from './components'
import { jobs } from './jobs'
import campus from './assets/campus.webp'
import campusSmall from './assets/campus-small.webp'
import terrace from './assets/terrace.webp'
import terraceSmall from './assets/terrace-small.webp'
import jobsDesktop from './assets/showcase-jobs-desktop.webp'
import jobsMobile from './assets/showcase-jobs-mobile.webp'
import cvDesktop from './assets/showcase-cv-desktop.webp'
import cvMobile from './assets/showcase-cv-mobile.webp'
import './home.css'

const steps = [
  { title: 'Find a job', description: 'Filter by city, pay, and the hours you’re free to work.' },
  { title: 'Apply', description: 'Build a practice CV and submit a simulated application.' },
  { title: 'Start working', description: 'Follow your application and revisit the role’s schedule and responsibilities.' },
]

export function Home({ saved, onSave }: { saved: string[]; onSave: (id: string) => void }) {
  const home = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.18 })
    home.current?.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="home" ref={home}>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-stage">
          <Link className="hero-cta" to="/jobs">Find a Job</Link>
          <h1 id="home-title">
            <span className="sr-only">StudentJob – </span>
            <span className="hero-line">Jobs and</span>{' '}
            <span className="hero-line hero-line--orange">Internships</span>{' '}
            <span className="hero-audience">for Kazakh students</span>
          </h1>
          <picture className="hero-image">
            <img src={terrace} srcSet={`${terraceSmall} 960w, ${terrace} 1920w`}
              sizes="(max-width: 760px) calc(100vw - 40px), calc(100vw - 48px)" width="1920" height="1280"
              alt="University students working together around a wooden table" fetchPriority="high" />
          </picture>
        </div>
        <div className="page-width hero-after">
          <p>Find part-time jobs and internships with no experience required</p>
          <Link className="button button--hero-outline" to="/cv">Build my CV</Link>
        </div>
      </section>

      <section className="page-width product-story" aria-labelledby="discovery-title">
        <picture className="product-shot product-shot--jobs" data-reveal>
          <source media="(max-width: 760px)" srcSet={jobsMobile} width="786" height="1300" />
          <img src={jobsDesktop} alt="StudentJob search with location, schedule and pay filters alongside a vacancy preview" loading="lazy" width="1120" height="820" />
        </picture>
        <div className="product-copy" data-reveal>
          <h2 id="discovery-title">Work that fits your timetable</h2>
          <p>Look for paid roles in Almaty, Astana, or remote. Compare monthly and per-shift pay, then match vacancies against your evening and weekend availability.</p>
          <Link className="button button--ink" to="/jobs">Explore jobs</Link>
        </div>
      </section>

      <section className="opportunities" aria-labelledby="featured-title">
        <div className="page-width">
          <div className="editorial-heading">
            <div><h2 id="featured-title">Featured jobs</h2><p>Sample roles for a first shift or internship.</p></div>
            <Link className="button button--ink-outline" to="/jobs">View all jobs</Link>
          </div>
          <ul className="featured-list" data-reveal>
            {jobs.slice(0, 3).map(job => (
              <li key={job.id} className="featured-row">
                <div className="featured-role">
                  <h3><Link to={`/jobs/${job.id}`}>{job.title}</Link></h3>
                  <p>{job.company}</p>
                </div>
                <span className="featured-meta">{job.city} <span aria-hidden="true">·</span> {job.type}</span>
                <Pay job={job} />
                <SampleBadge />
                <SaveButton job={job} saved={saved.includes(job.id)} onSave={onSave} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="study-stats" aria-labelledby="statistics-title">
        <div className="page-width">
          <h2 id="statistics-title">Why StudentJob?</h2>
          <dl className="stat-list">
            <div className="stat-row" data-reveal>
              <dt>678,100</dt>
              <dd><p>Higher education students in Kazakhstan at the start of 2025/26</p>
                <ExternalLink href={sources.enrollment}>Bureau of National Statistics</ExternalLink></dd>
            </div>
            <div className="stat-row" data-reveal>
              <dt>64%</dt>
              <dd><p>Of hh.kz respondents already combine study and work or plan to</p>
                <ExternalLink href={sources.survey}>hh.kz survey, 2025</ExternalLink></dd>
            </div>
            <div className="stat-row" data-reveal>
              <dt>46%</dt>
              <dd><p>Of hh.kz respondents chose a flexible schedule as a good fit</p>
                <ExternalLink href={sources.survey}>hh.kz survey, 2025</ExternalLink></dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="page-width workflow-story" aria-labelledby="steps-title">
        <div className="workflow-copy" data-reveal>
          <h2 id="steps-title">How it works</h2>
          <ol className="workflow-steps">
            {steps.map(({ title, description }, index) => (
              <li key={title}>
                <span className="step-index" aria-hidden="true">0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <picture className="product-shot product-shot--cv" data-reveal>
          <source media="(max-width: 760px)" srcSet={cvMobile} width="714" height="984" />
          <img src={cvDesktop} alt="StudentJob’s CV builder showing a completed fictional profile and live CV preview" width="1120" height="820" loading="lazy" />
        </picture>
      </section>

      <section className="mission" aria-labelledby="sdg-title">
        <div className="page-width mission-layout">
          <div className="mission-copy" data-reveal>
            <p className="mission-goal">UN Sustainable Development Goal 8</p>
            <h2 id="sdg-title">Decent work and economic growth</h2>
            <p>StudentJob is an SDU University startup project that helps students explore paid work alongside their studies.</p>
            <ExternalLink href={sources.sdg}>Explore UN Goal 8</ExternalLink>
          </div>
          <picture className="mission-photo">
            <img src={campus} srcSet={`${campusSmall} 660w, ${campus} 1200w`} sizes="(max-width: 760px) calc(100vw - 40px), 550px"
              alt="A group of students in conversation around a study table" width="1200" height="800" loading="lazy" />
          </picture>
        </div>
      </section>
    </div>
  )
}
