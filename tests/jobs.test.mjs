import assert from 'node:assert/strict'
import { test } from 'node:test'
import { defaultFilters, filterJobs, jobs } from '../src/jobs.ts'
import { availabilityPresets, recommendJobs, scheduleOverlap } from '../src/matching.ts'

const filter = filters => filterJobs(jobs, { ...defaultFilters, ...filters })

test('the catalog has twelve unique jobs and preserves the required fixtures', () => {
  assert.equal(jobs.length, 12)
  assert.equal(new Set(jobs.map(job => job.id)).size, 12)
  const required = [
    ['barista-assistant', 'Almaty', 'Part-time', 80000, 'month', true],
    ['library-assistant', 'Astana', 'Part-time', 70000, 'month', true],
    ['social-media-intern', 'Remote', 'Internship', 60000, 'month', true],
    ['event-promoter', 'Almaty', 'Part-time', 5000, 'shift', true],
    ['tutor-assistant', 'Astana', 'Part-time', 90000, 'month', false],
    ['office-assistant', 'Almaty', 'Part-time', 100000, 'month', false],
  ]
  for (const [id, city, type, pay, unit, entry] of required) {
    const found = jobs.find(job => job.id === id)
    assert.deepEqual([found.city, found.type, found.pay, found.unit, found.entry], [city, type, pay, unit, entry])
  }
  assert.deepEqual(jobs.find(job => job.id === 'library-assistant').availability, ['Weekend'])
  assert.deepEqual(jobs.find(job => job.id === 'event-promoter').availability, ['Evening'])
})

test('keyword search ignores case and whitespace and combines with the categorical filters', () => {
  assert.deepEqual(filter({ query: '  TULPAR internship ', city: 'Remote', entry: true }).map(job => job.id), ['social-media-intern'])
  assert.equal(filter({ query: 'TULPAR', city: 'Astana' }).length, 0)
  assert.equal(filter({ city: 'Almaty', type: 'Part-time', schedule: 'Evening', entry: true }).length, 2)
})

test('salary bounds are inclusive and never compare pay across periods', () => {
  assert.equal(filter({ unit: 'shift', min: 5000, max: 7500 }).length, 2)
  assert.equal(filter({ unit: 'month', min: 5000, max: 7500 }).length, 0)
  assert.deepEqual(filter({ unit: 'month', min: 80000, max: 80000 }).map(job => job.id), ['barista-assistant'])
})

test('weekly matching counts covered hours, including partial overlap across time blocks', () => {
  const library = jobs.find(job => job.id === 'library-assistant')
  assert.equal(scheduleOverlap(library.shifts, []), null)
  assert.deepEqual(scheduleOverlap(library.shifts, ['Saturday:Morning']), {
    available: 2, listed: 8, percent: 25, fullShifts: 0,
  })
  assert.deepEqual(scheduleOverlap(library.shifts, ['Saturday:Morning', 'Saturday:Afternoon']), {
    available: 4, listed: 8, percent: 50, fullShifts: 1,
  })
  assert.deepEqual(scheduleOverlap(library.shifts, ['Monday:Evening']), {
    available: 0, listed: 8, percent: 0, fullShifts: 0,
  })
  const weekends = availabilityPresets.find(preset => preset.label === 'Weekends').slots
  assert.equal(scheduleOverlap(library.shifts, weekends).percent, 100)
  assert.equal(jobs.filter(job => scheduleOverlap(job.shifts, weekends).fullShifts > 0).length, 6)
})

test('recommendations rank all six signals and skip missing profile information', () => {
  const results = jobs.map(job => ({ job, overlap: scheduleOverlap(job.shifts, ['Monday:Evening']) }))
  const ranked = recommendJobs(results, {
    major: 'BA in Digital Media', skills: ['  CANVA  '], city: 'Remote', type: 'Internship',
  })
  assert.equal(ranked[0].job.id, 'social-media-intern')
  assert.deepEqual(ranked[0].recommendation, {
    points: 6, possible: 6,
    reasons: ['Matching skill: Canva.', 'Relevant to your major.', 'In your selected location.',
      'Matches your preferred job type.', 'Matches your availability.', 'No experience required.'],
  })
  assert.deepEqual(
    recommendJobs([{ job: jobs.find(job => job.id === 'office-assistant'), overlap: null }], {
      major: '', skills: [], city: '', type: '',
    })[0].recommendation, { points: 0, possible: 1, reasons: [] },
  )
  assert.equal(results[0].job.id, 'barista-assistant')
})
