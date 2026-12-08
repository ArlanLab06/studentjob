import type { Shift } from './matching'

export const cities = ['Almaty', 'Astana', 'Remote'] as const
export const jobTypes = ['Part-time', 'Internship'] as const
export const schedules = ['Evening', 'Weekend'] as const
export type City = typeof cities[number]
export type JobType = typeof jobTypes[number]
export type Availability = typeof schedules[number]
export type PayUnit = 'month' | 'shift'
export type JobIcon = 'coffee' | 'book' | 'camera' | 'event' | 'tutor' | 'office' | 'design' | 'chat' | 'code' | 'shop' | 'video' | 'check'

export type Job = {
  id: string
  title: string
  company: string
  city: City
  type: JobType
  availability: Availability[]
  schedule: string
  shifts: Shift[]
  relevance: { skills: string[]; majors: string[] }
  pay: number
  unit: PayUnit
  entry: boolean
  icon: JobIcon
  description: string
  responsibilities: string[]
  requirements: string[]
}

export const jobs: Job[] = [
  {
    id: 'barista-assistant', title: 'Barista Assistant', company: 'Apricot & Steam', city: 'Almaty',
    type: 'Part-time', availability: ['Evening', 'Weekend'], schedule: 'Evening or weekend shifts',
    shifts: [{ day: 'Tuesday', start: 17, end: 21 }, { day: 'Thursday', start: 17, end: 21 }, { day: 'Saturday', start: 13, end: 17 }],
    relevance: { skills: ['Customer service', 'Teamwork', 'Communication', 'Hospitality'], majors: ['Hospitality', 'Tourism'] },
    pay: 80000, unit: 'month', entry: true, icon: 'coffee',
    description: 'Learn the basics of specialty coffee at a small neighborhood café. You’ll work alongside a lead barista and choose shifts that fit around your classes.',
    responsibilities: ['Help prepare espresso drinks and seasonal specials.', 'Welcome guests and assist with orders.', 'Restock supplies and keep the bar organized.'],
    requirements: ['Friendly communication and attention to detail.', 'Availability for two shifts each week.'],
  },
  {
    id: 'social-media-intern', title: 'Social Media Intern', company: 'Tulpar Creative Lab', city: 'Remote',
    type: 'Internship', availability: ['Evening', 'Weekend'], schedule: 'Flexible hours, including evenings or weekends',
    shifts: [{ day: 'Monday', start: 18, end: 20 }, { day: 'Wednesday', start: 18, end: 20 }, { day: 'Saturday', start: 12, end: 14 }],
    relevance: { skills: ['Canva', 'Content writing', 'Social media', 'Copywriting', 'Video editing'], majors: ['Digital Media', 'Marketing', 'Communications', 'Journalism'] },
    pay: 60000, unit: 'month', entry: true, icon: 'camera',
    description: 'Help a small creative team plan and publish social content. Learn how a brief becomes a finished post and get feedback on your work each week.',
    responsibilities: ['Draft captions and storyboard short clips.', 'Organize a weekly content calendar.', 'Summarize engagement data for the team.'],
    requirements: ['Curiosity about online communities.', 'Comfort collaborating in shared documents.'],
  },
  {
    id: 'library-assistant', title: 'Library Assistant', company: 'Paper Lantern Library', city: 'Astana',
    type: 'Part-time', availability: ['Weekend'], schedule: 'Weekend shifts',
    shifts: [{ day: 'Saturday', start: 10, end: 14 }, { day: 'Sunday', start: 10, end: 14 }],
    relevance: { skills: ['Research', 'Organization', 'Cataloguing', 'Data entry'], majors: ['Library Science', 'Education', 'English Literature'] },
    pay: 70000, unit: 'month', entry: true, icon: 'book',
    description: 'Support a quiet community reading space on weekends. A staff librarian will show you the catalogue and the daily routine.',
    responsibilities: ['Check books in and out at the front desk.', 'Shelve returns and update displays.', 'Help visitors find books and study areas.'],
    requirements: ['A careful, organized approach.', 'Availability on Saturdays or Sundays.'],
  },
  {
    id: 'event-promoter', title: 'Event Promoter', company: 'Steppe Signal Events', city: 'Almaty',
    type: 'Part-time', availability: ['Evening'], schedule: 'Evening shifts',
    shifts: [{ day: 'Friday', start: 18, end: 21 }],
    relevance: { skills: ['Communication', 'Event planning', 'Public speaking', 'Customer service'], majors: ['Marketing', 'Communications', 'Hospitality', 'Tourism'] },
    pay: 5000, unit: 'shift', entry: true, icon: 'event',
    description: 'Help welcome audiences to pop-up markets and local cultural events. Evening shifts are offered one event at a time.',
    responsibilities: ['Share event information with visitors.', 'Support check-in and wayfinding.', 'Set up and pack down signs and materials.'],
    requirements: ['Comfort speaking with new people.', 'Availability after classes on event days.'],
  },
  {
    id: 'tutor-assistant', title: 'Tutor Assistant', company: 'Orion Study Club', city: 'Astana',
    type: 'Part-time', availability: ['Evening'], schedule: 'Weekday evenings',
    shifts: [{ day: 'Tuesday', start: 17, end: 20 }, { day: 'Thursday', start: 17, end: 20 }],
    relevance: { skills: ['Tutoring', 'Algebra', 'Mathematics', 'Mentoring'], majors: ['Mathematics', 'Education', 'Teaching'] },
    pay: 90000, unit: 'month', entry: false, icon: 'tutor',
    description: 'Support small-group mathematics sessions for secondary school pupils. The lead tutor provides lesson plans and reviews your work.',
    responsibilities: ['Prepare practice worksheets.', 'Work through exercises with small groups.', 'Share notes about areas that need more practice.'],
    requirements: ['Confidence with secondary-school algebra.', 'Tutoring, mentoring, or classroom volunteering preferred.'],
  },
  {
    id: 'office-assistant', title: 'Office Assistant', company: 'Cobalt Desk Co.', city: 'Almaty',
    type: 'Part-time', availability: [], schedule: 'Weekday mornings',
    shifts: [{ day: 'Monday', start: 9, end: 12 }, { day: 'Wednesday', start: 9, end: 12 }, { day: 'Friday', start: 9, end: 12 }],
    relevance: { skills: ['Google Sheets', 'Excel', 'Data entry', 'Organization'], majors: ['Business Administration', 'Management', 'Accounting'] },
    pay: 100000, unit: 'month', entry: false, icon: 'office',
    description: 'Keep a shared office running smoothly for a small operations team. This role has regular weekday morning hours.',
    responsibilities: ['Update bookings and internal records.', 'Organize files and scan incoming documents.', 'Prepare rooms for meetings.'],
    requirements: ['Comfort with spreadsheets and calendars.', 'Prior admin or student-club coordination preferred.'],
  },
  {
    id: 'design-intern', title: 'Design Intern', company: 'Kite & Grid Studio', city: 'Remote',
    type: 'Internship', availability: ['Evening'], schedule: 'Flexible evenings',
    shifts: [{ day: 'Tuesday', start: 18, end: 21 }, { day: 'Thursday', start: 18, end: 21 }],
    relevance: { skills: ['Canva', 'Figma', 'Typography', 'Graphic design', 'Illustration'], majors: ['Graphic Design', 'Visual Communication', 'Design'] },
    pay: 85000, unit: 'month', entry: true, icon: 'design',
    description: 'Practice layout, typography, and visual storytelling on small design projects with a weekly mentoring session.',
    responsibilities: ['Collect references and create mood boards.', 'Draft layouts for social and editorial projects.', 'Organize shared design files and revisions.'],
    requirements: ['Basic familiarity with a design tool.', 'Class projects or personal work welcome.'],
  },
  {
    id: 'customer-support-assistant', title: 'Customer Support Assistant', company: 'North Loop Market', city: 'Astana',
    type: 'Part-time', availability: ['Weekend'], schedule: 'Weekend afternoons',
    shifts: [{ day: 'Saturday', start: 13, end: 17 }, { day: 'Sunday', start: 13, end: 17 }],
    relevance: { skills: ['Customer service', 'Written communication', 'Communication', 'Troubleshooting'], majors: ['Business Administration', 'Management', 'Communications'] },
    pay: 95000, unit: 'month', entry: true, icon: 'chat',
    description: 'Help shoppers navigate orders for a small online marketplace. You’ll use prepared guides and get support from a shift lead.',
    responsibilities: ['Reply to order questions in chat.', 'Record common issues for the operations team.', 'Send complex cases to a shift lead.'],
    requirements: ['Clear written communication.', 'Comfort following a shared support guide.'],
  },
  {
    id: 'web-development-intern', title: 'Web Development Intern', company: 'Blue Yurt Digital', city: 'Remote',
    type: 'Internship', availability: ['Evening', 'Weekend'], schedule: 'Flexible evenings and weekends',
    shifts: [{ day: 'Wednesday', start: 18, end: 21 }, { day: 'Sunday', start: 13, end: 17 }],
    relevance: { skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Git'], majors: ['Computer Science', 'Software Engineering', 'Information Technology'] },
    pay: 120000, unit: 'month', entry: false, icon: 'code',
    description: 'Make small interface improvements to a demo web product and learn to work with code reviews and accessibility checks.',
    responsibilities: ['Build and test small front-end changes.', 'Fix issues in responsive layouts.', 'Document what changed in pull requests.'],
    requirements: ['Familiarity with HTML, CSS, and JavaScript.', 'A coursework or personal web project preferred.'],
  },
  {
    id: 'retail-floor-assistant', title: 'Retail Floor Assistant', company: 'Juniper Corner Goods', city: 'Almaty',
    type: 'Part-time', availability: ['Weekend'], schedule: 'Weekend shifts',
    shifts: [{ day: 'Saturday', start: 10, end: 14 }, { day: 'Sunday', start: 12, end: 16 }],
    relevance: { skills: ['Customer service', 'Teamwork', 'Inventory', 'Sales'], majors: ['Business Administration', 'Retail Management', 'Marketing'] },
    pay: 7500, unit: 'shift', entry: true, icon: 'shop',
    description: 'Support a weekend pop-up shop featuring small batches of stationery and home goods. Training takes place during your first shift.',
    responsibilities: ['Help shoppers compare products.', 'Restock and label displays.', 'Count remaining items with the shift lead.'],
    requirements: ['Reliable weekend availability.', 'Comfort standing during the shift.'],
  },
  {
    id: 'video-production-intern', title: 'Video Production Intern', company: 'Amber Frame Media', city: 'Astana',
    type: 'Internship', availability: [], schedule: 'Weekday afternoons',
    shifts: [{ day: 'Tuesday', start: 13, end: 16 }, { day: 'Thursday', start: 13, end: 16 }],
    relevance: { skills: ['Video editing', 'Storyboarding', 'Photography', 'Captioning'], majors: ['Digital Media', 'Film', 'Media Production', 'Communications'] },
    pay: 105000, unit: 'month', entry: true, icon: 'video',
    description: 'Learn the production workflow for short interview and educational videos, from preparing a shot list to delivering captions.',
    responsibilities: ['Organize footage and production notes.', 'Help set up camera and lighting equipment.', 'Prepare caption drafts for short videos.'],
    requirements: ['Interest in visual storytelling.', 'Availability for two weekday afternoons.'],
  },
  {
    id: 'software-qa-intern', title: 'Software QA Intern', company: 'Cloud Finch Software', city: 'Almaty',
    type: 'Internship', availability: [], schedule: 'Weekday afternoons',
    shifts: [{ day: 'Monday', start: 13, end: 16 }, { day: 'Wednesday', start: 13, end: 16 }],
    relevance: { skills: ['Software testing', 'QA', 'Test cases', 'Bug reporting', 'Attention to detail'], majors: ['Computer Science', 'Software Engineering', 'Information Technology'] },
    pay: 110000, unit: 'month', entry: true, icon: 'check',
    description: 'Learn how a small software team verifies changes before release. A mentor will help you turn product requirements into clear test cases.',
    responsibilities: ['Run browser checks on a demo app.', 'Write clear reports for visual and functional defects.', 'Verify fixes and update checklists.'],
    requirements: ['An interest in how web products work.', 'Patience and attention to detail.'],
  },
]

export type Filters = {
  query: string
  city: City | ''
  type: JobType | ''
  schedule: Availability | ''
  unit: PayUnit | ''
  min: number
  max: number
  entry: boolean
}

export const payLimits = { month: 150000, shift: 10000 }
export const defaultFilters: Filters = {
  query: '', city: '', type: '', schedule: '', unit: '', min: 0, max: payLimits.month, entry: false,
}

export function filterJobs(list: Job[], filters: Filters): Job[] {
  const terms = filters.query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return list.filter(job => {
    const searchText = [job.title, job.company, job.city, job.type, job.description, job.schedule].join(' ').toLowerCase()
    return terms.every(term => searchText.includes(term))
      && (!filters.city || job.city === filters.city)
      && (!filters.type || job.type === filters.type)
      && (!filters.schedule || job.availability.includes(filters.schedule))
      && (!filters.unit || (job.unit === filters.unit && job.pay >= filters.min && job.pay <= filters.max))
      && (!filters.entry || job.entry)
  })
}

export function salary(amount: number) {
  return new Intl.NumberFormat('en-US').format(amount)
}
