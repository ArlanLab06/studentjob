import { jobs } from './jobs'

export type Application = { jobId: string; date: string; status: 'Pending' | 'Viewed'; sample?: boolean }

const prefix = 'studentjob:v1:'
export const savedKey = prefix + 'saved'
export const applicationPrefix = prefix + 'application:'
const sampleApplications: Application[] = [
  { jobId: 'design-intern', date: '2026-11-12T08:00:00Z', status: 'Viewed', sample: true },
  { jobId: 'customer-support-assistant', date: '2026-11-16T08:00:00Z', status: 'Pending', sample: true },
]

export function readStorage(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Keep the current demo usable when browser storage is unavailable.
  }
}

export function readSaved(): string[] {
  const saved = readStorage(savedKey)
  return Array.isArray(saved) ? jobs.filter(job => saved.includes(job.id)).map(job => job.id) : []
}

export function readApplications(): Application[] {
  const samples = new Map(sampleApplications.map(application => [application.jobId, application]))
  const result: Application[] = []
  for (const { id } of jobs) {
    const date = readStorage(applicationPrefix + id)
    if (typeof date === 'string' && Number.isFinite(Date.parse(date))) {
      result.push({ jobId: id, date, status: 'Pending' })
    } else {
      const sample = samples.get(id)
      if (sample) result.push(sample)
    }
  }
  return result.sort((first, second) => Date.parse(second.date) - Date.parse(first.date))
}
