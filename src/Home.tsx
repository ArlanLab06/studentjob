import { BriefcaseBusiness, ClipboardPenLine, GraduationCap, MapPin, Search, Sparkles, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ExternalLink, JobCard, sources } from './components'
import { jobs } from './jobs'
import campus from './assets/campus.webp'
import campusSmall from './assets/campus-small.webp'

const steps = [
  { title: 'Find a job', description: 'Search for roles by city, pay, and the hours you have free.', icon: Search },
  { title: 'Apply', description: 'Build a demo CV and practice applying in a few clicks.', icon: ClipboardPenLine },
  { title: 'Start working', description: 'Explore what your first shifts or internship could look like.', icon: BriefcaseBusiness },
]

export function Home({ saved, onSave }: { saved: string[]; onSave: (id: string) => void }) {
  return (
    <>
      <section className="hero">
        <div className="page-width hero-grid">
          <div className="hero-content">
            <p className="hero-kicker"><GraduationCap size={18} aria-hidden="true" /> Built for students in Kazakhstan</p>
            <h1>StudentJob –<br />Jobs and Internships<br /> <span>for Kazakh students</span></h1>
            <p className="hero-tagline">Find part-time jobs and internships with no experience required</p>
            <div className="hero-actions">
              <Link className="button button--primary" to="/jobs"><Search size={19} aria-hidden="true" />Find a Job</Link>
              <Link className="button button--outline" to="/cv">Build my CV</Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-photo">
              <img src={campus} srcSet={`${campusSmall} 660w, ${campus} 1200w`} sizes="(max-width: 760px) 90vw, 540px"
                alt="University students working together around a wooden table" fetchPriority="high" />
            </div>
            <div className="photo-spark" aria-hidden="true"><Sparkles size={39} strokeWidth={1.9} /></div>
            <div className="photo-tag"><MapPin aria-hidden="true" size={18} />Almaty · Astana · Remote</div>
          </div>
        </div>
      </section>

      <section className="featured section-space" aria-labelledby="featured-title">
        <div className="page-width">
          <div className="section-heading">
            <div><h2 id="featured-title">Featured jobs</h2><p>Explore sample roles that fit around university life.</p></div>
            <Link className="button button--outline" to="/jobs">View all jobs</Link>
          </div>
          <div className="featured-grid">
            {jobs.slice(0, 3).map(job => <JobCard key={job.id} job={job} saved={saved.includes(job.id)} onSave={onSave} />)}
          </div>
        </div>
      </section>

      <section className="steps section-space" aria-labelledby="steps-title">
        <div className="page-width">
          <div className="section-heading"><div><h2 id="steps-title">How it works</h2></div></div>
          <div className="steps-grid">
            {steps.map(({ title, description, icon: Icon }) => (
              <div className="step" key={title}>
                <span className="step-icon"><Icon aria-hidden="true" size={27} /></span>
                <h3>{title}</h3><p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="statistics section-space" aria-labelledby="statistics-title">
        <div className="page-width">
          <div className="section-heading">
            <div><h2 id="statistics-title">Why StudentJob?</h2><p>For students balancing coursework and a first job.</p></div>
          </div>
          <div className="statistics-grid">
            <div><strong>678,100</strong><p>Higher education students in Kazakhstan at the start of 2025/26</p>
              <ExternalLink href={sources.enrollment}>Bureau of National Statistics</ExternalLink></div>
            <div><strong>64%</strong><p>Of hh.kz respondents already combine study and work or plan to</p>
              <ExternalLink href={sources.survey}>hh.kz survey, 2025</ExternalLink></div>
            <div><strong>46%</strong><p>Of hh.kz respondents chose a flexible schedule as a good fit</p>
              <ExternalLink href={sources.survey}>hh.kz survey, 2025</ExternalLink></div>
          </div>
        </div>
      </section>

      <section className="sdg section-space" aria-labelledby="sdg-title">
        <div className="page-width sdg-card">
          <span className="sdg-icon"><TrendingUp aria-hidden="true" size={44} /><strong>SDG 8</strong></span>
          <div>
            <h2 id="sdg-title">Decent work and economic growth</h2>
            <p>StudentJob is an SDU University startup project aligned with UN Sustainable Development Goal 8. Our prototype lets students explore what paid work can look like alongside their studies.</p>
            <ExternalLink href={sources.sdg}>Explore UN Goal 8</ExternalLink>
          </div>
        </div>
      </section>
    </>
  )
}
