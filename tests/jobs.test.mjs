import assert from 'node:assert/strict'
import { test } from 'node:test'
import { defaultFilters, filterJobs, jobs, matchesAvailability, recommendJobs } from '../src/jobs.ts'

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

test('availability matching and recommendation ranking use the selected preferences', () => {
  const weekendRoles = jobs.filter(job => matchesAvailability(job, ['Weekend']))
  assert.ok(weekendRoles.some(job => job.id === 'library-assistant'))
  assert.ok(!weekendRoles.some(job => job.id === 'event-promoter'))
  const ranked = recommendJobs(jobs, ['Weekend'], 'Internship', 'Remote')
  assert.equal(ranked[0].id, 'social-media-intern')
  assert.equal(jobs[0].id, 'barista-assistant')
})
