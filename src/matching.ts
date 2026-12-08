import type { City, Job, JobType } from './jobs'

export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const
export const periods = [
  { name: 'Morning', start: 8, end: 12 },
  { name: 'Afternoon', start: 12, end: 17 },
  { name: 'Evening', start: 17, end: 22 },
] as const

type Day = typeof days[number]
export type WeeklySlot = `${Day}:${typeof periods[number]['name']}`
export type Shift = { day: Day; start: number; end: number }
export type ScheduleOverlap = { available: number; listed: number; percent: number; fullShifts: number }

export const availabilityPresets = [
  { label: 'Evenings', slots: days.map(day => `${day}:Evening` as const) },
  { label: 'Weekends', slots: days.slice(5).flatMap(day => periods.map(period => `${day}:${period.name}` as const)) },
]

export function hoursRange(start: number, end: number) {
  return `${String(start).padStart(2, '0')}:00–${String(end).padStart(2, '0')}:00`
}

export function scheduleOverlap(shifts: Shift[], availability: WeeklySlot[]): ScheduleOverlap | null {
  if (!availability.length || !shifts.length) return null
  let available = 0
  let listed = 0
  let fullShifts = 0
  for (const shift of shifts) {
    const duration = shift.end - shift.start
    const covered = periods.reduce((hours, period) => {
      if (!availability.includes(`${shift.day}:${period.name}`)) return hours
      return hours + Math.max(0, Math.min(shift.end, period.end) - Math.max(shift.start, period.start))
    }, 0)
    listed += duration
    available += covered
    if (covered === duration) fullShifts++
  }
  return { available, listed, percent: Math.round((available / listed) * 100), fullShifts }
}

type Preferences = { major: string; skills: string[]; city: City | ''; type: JobType | '' }
type Recommendation = { points: number; possible: number; reasons: string[] }
export type JobResult = { job: Job; overlap: ScheduleOverlap | null; recommendation?: Recommendation }

function normalize(value: string) {
  return value.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim()
}

export function recommendJobs(results: JobResult[], preferences: Preferences): JobResult[] {
  const skills = preferences.skills.map(normalize).filter(Boolean)
  const major = normalize(preferences.major)

  return results.map(result => {
    const { job, overlap } = result
    const matchedSkill = job.relevance.skills.find(skill => skills.includes(normalize(skill)))
    const matchesMajor = major && job.relevance.majors.some(item => ` ${major} `.includes(` ${normalize(item)} `))
    const possible = 1 + [skills.length > 0, Boolean(major), Boolean(preferences.city), Boolean(preferences.type), Boolean(overlap)].filter(Boolean).length
    const reasons = [
      matchedSkill ? `Matching skill: ${matchedSkill}.` : '',
      matchesMajor ? 'Relevant to your major.' : '',
      preferences.city === job.city ? 'In your selected location.' : '',
      preferences.type === job.type ? 'Matches your preferred job type.' : '',
      overlap?.fullShifts ? 'Matches your availability.' : '',
      job.entry ? 'No experience required.' : '',
    ].filter(Boolean)
    return { ...result, recommendation: { points: reasons.length, possible, reasons } }
  }).sort((first, second) =>
    second.recommendation.points - first.recommendation.points ||
    (second.overlap?.percent ?? 0) - (first.overlap?.percent ?? 0),
  )
}
