import { Check, FileText, LockKeyhole, Sparkles, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Select } from './components'
import { AvailabilityCalendar, type AvailabilityProps } from './AvailabilityCalendar'
import { listSkills, type Profile } from './profile'

const sampleProfile: Profile = {
  name: 'Amina Sarybayeva',
  university: 'Horizon Steppe University',
  major: 'Digital Media',
  year: 'Year 2',
  skills: 'Canva, Content writing, Teamwork, Google Sheets',
  experience: 'Coordinated a campus media club project and wrote posts for a student film showcase.',
}

const fields = [
  { key: 'name', label: 'Full name', placeholder: 'e.g. Amina Sarybayeva' },
  { key: 'university', label: 'University', placeholder: 'e.g. Horizon Steppe University' },
  { key: 'major', label: 'Major', placeholder: 'e.g. Digital Media' },
] as const

export function CvPage({ profile, onChange, availability, onAvailabilityChange }: AvailabilityProps & {
  profile: Profile; onChange: (profile: Profile) => void
}) {
  const [notice, setNotice] = useState('')
  const [pdfState, setPdfState] = useState<'idle' | 'downloading' | 'error'>('idle')
  const skills = listSkills(profile.skills)
  const canDownload = Object.values(profile).some(value => value.trim())
  const complete = [profile.name.trim(), profile.university.trim(), profile.major.trim(), profile.year, skills.length].filter(Boolean).length
  const percent = complete * 20
  const initials = profile.name.trim().split(/\s+/).slice(0, 2).map(word => [...word][0]).join('').toUpperCase()

  function update(key: keyof Profile, value: string) {
    setNotice('')
    onChange({ ...profile, [key]: value })
  }

  async function download() {
    setPdfState('downloading')
    try {
      const { downloadCv } = await import('./cvPdf')
      await downloadCv(profile)
      setPdfState('idle')
    } catch {
      setPdfState('error')
    }
  }

  return (
    <section className="page-width inner-page cv-page">
      <div className="page-heading"><h1>My CV</h1><p>Build a student CV with your education, skills, and projects.</p></div>
      <p className="privacy-banner"><LockKeyhole size={19} aria-hidden="true" /><span><strong>Demo privacy</strong> · Use fictional information only. CV entries stay in memory for this session and clear on reload.</span></p>
      <div className="cv-grid">
        <form className="panel cv-form" autoComplete="off" onSubmit={event => {
          event.preventDefault()
          setNotice('CV saved for this session.')
        }}>
          <div className="cv-form-heading"><h2>Profile details</h2>
            <button className="button button--outline" type="button" onClick={() => {
              onChange(sampleProfile)
              setNotice('Sample profile loaded.')
            }}><Sparkles size={17} aria-hidden="true" />Use sample profile</button>
          </div>
          <div className="completion">
            <div><label htmlFor="profile-progress">Profile completion</label><strong>{percent}%</strong></div>
            <progress id="profile-progress" value={percent} max="100" />
          </div>
          <div className="profile-fields">
            {fields.map(field => <label key={field.key}>{field.label}
              <input required autoComplete="off" maxLength={100} placeholder={field.placeholder}
                value={profile[field.key]} onChange={event => update(field.key, event.target.value)} />
            </label>)}
            <label>Year of study
              <Select required value={profile.year} onChange={event => update('year', event.target.value)}>
                <option value="">Select year</option><option>Year 1</option><option>Year 2</option>
                <option>Year 3</option><option>Year 4</option><option>Year 5 or above</option>
              </Select>
            </label>
            <label className="full-field">Skills
              <input required autoComplete="off" maxLength={300} placeholder="Separate skills with commas" value={profile.skills}
                onChange={event => update('skills', event.target.value)} />
            </label>
            <label className="full-field">Experience summary <span className="optional">(optional)</span>
              <textarea rows={4} maxLength={1200} aria-describedby="experience-hint" value={profile.experience}
                onChange={event => update('experience', event.target.value)} />
              <small id="experience-hint">No experience? Describe your skills and projects.</small>
            </label>
          </div>
          <div className="form-actions cv-actions">
            <button className="button button--primary" type="submit" disabled={percent < 100}>Save CV</button>
            <span className="form-notice" role="status">{notice && <><Check size={17} aria-hidden="true" />{notice}</>}</span>
          </div>
        </form>
        <aside className="panel cv-preview" aria-label="CV preview">
          <div className="cv-preview-label"><FileText size={18} aria-hidden="true" />CV preview</div>
          <div className="cv-paper">
            <div className="cv-avatar">{initials || <UserRound size={25} aria-hidden="true" />}</div>
            <h2>{profile.name.trim() || 'Your name'}</h2>
            <p>{profile.major.trim() || 'Your major'}</p>
            <div><h3>Education</h3><p>{profile.university.trim() || 'Your university'}{profile.year ? ` · ${profile.year}` : ''}</p></div>
            <div><h3>Skills</h3>{skills.length ? <ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul> : <p>Your skills appear here.</p>}</div>
            {profile.experience.trim() && <div><h3>Experience & projects</h3><p className="experience-preview">{profile.experience}</p></div>}
          </div>
          <div className="cv-download">
            <button className="button button--outline" type="button" disabled={!canDownload || pdfState === 'downloading'}
              onClick={download}>{pdfState === 'downloading' ? 'Preparing PDF…' : 'Download CV as PDF'}</button>
            {pdfState === 'error' && <p role="alert">The PDF couldn’t be prepared. Please try again.</p>}
          </div>
        </aside>
      </div>
      <details className="panel availability-panel">
        <summary>My availability</summary>
        <AvailabilityCalendar availability={availability} onAvailabilityChange={onAvailabilityChange} />
      </details>
    </section>
  )
}
