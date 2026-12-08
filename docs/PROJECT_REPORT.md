# StudentJob academic project report

## Academic scope

StudentJob is an SDU University startup prototype for university students aged 18–25 in Kazakhstan. It is built around three tasks: finding a role around classes, presenting skills and projects in a CV, and tracking a simulated application. The catalogue covers Almaty, Astana, and remote work and expresses compensation in KZT.

## SDG 8 alignment and evidence

SDG 8 addresses decent work and economic growth. StudentJob explores a small part of target 8.5 by making entry routes, pay periods, and schedules visible to young adults. The prototype demonstrates access and discovery. It does not measure employment or economic outcomes.

The Bureau of National Statistics counted 678,100 higher education students at the beginning of 2025/26. In a September 2025 hh.kz survey of about 580 respondents, 27% said they already combined work and study and 37% said they planned to. The resulting 64% is the sum of those two responses. On a separate multiple-response question, 46% selected flexible hours as an optimal schedule for combining work and study. The percentages describe survey respondents.

## Architecture and privacy

React and TypeScript render the landing page, searchable catalogue, dedicated vacancy routes, CV, confirmation, and application dashboard. Vite builds a static bundle. Tailwind provides base styling and tokens, while responsive CSS and Lucide icons support the interface. React Router uses URL fragments and Vite uses the `/studentjob/` base. Fonts and images are bundled with the application.

The catalogue is typed local sample data. Monthly and per-shift filtering each use their own bounds. The weekly calendar measures covered hours against each vacancy’s listed shifts. The schedule filter requires one complete shift. Recommendations award one point per matching criterion, using the information the student supplied and the role’s experience requirement. CV fields and availability use in-memory state. Export builds a one-page A4 PDF in the browser. Local storage holds bookmark IDs and a simulated timestamp keyed by job ID. The browser runs the whole demo without an application server, accounts, analytics, or employer communication.

## AI usage disclosure

OpenAI Codex assisted with source verification, original interface design, implementation, fictional content, test automation, and documentation. All companies, applicant details, vacancies, and application events in the demo are fictional. The photography is separately credited under the Pexels and Unsplash licenses. Automated checks are engineering evidence. Human participant feedback has yet to be collected.

## Testing

| Check | Result |
| --- | --- |
| Unit tests | Five passed, covering the catalogue, combined filters, salary boundaries, partial and full schedule overlap, and recommendation scoring. |
| Production build | TypeScript checks and the Vite production build passed. |
| Desktop and mobile browser tests | Six passed on desktop Chrome and a mobile Chromium viewport. They covered the application flow, duplicate blocking, storage after reload, job filters, schedule matching, recommendation scores, CV download and privacy, hamburger navigation, and horizontal overflow. |
| Routing | The production preview served `/studentjob/` and reopened a direct vacancy and confirmation route after reload. |

## Limitations

The app has a fixed catalogue of demo vacancies, three fixed time blocks per day, and rules-based recommendations. Application statuses are simulated. Bookmarks and application history are specific to the current browser and can be cleared with site data. CV entries clear on reload. The usability exercise below is planned.

## Usability testing template

Recruit university students in the target age range. Use only fictional information and record no names or contact information in the testing log.

| Task | Completion (yes/no) | Time | Observed friction or direct comment |
| --- | --- | --- | --- |
| Find an Astana weekend vacancy that requires no experience |  |  |  |
| Save a vacancy and retrieve it from Saved jobs |  |  |  |
| Load the sample CV and update one skill |  |  |  |
| Submit a simulated application and locate its status |  |  |  |

After each task, ask how easy it was on a 1–5 scale. At the end, ask which detail or interaction they would change first.

## References (APA 7)

Bagdatuly, M. (2025, September 19). *Учёба и работа: реальный баланс или испытание на прочность?* [Study and work: A real balance or a test of endurance?]. hh.kz. https://hh.kz/article/33995

Bureau of National Statistics of the Agency for Strategic Planning and Reforms of the Republic of Kazakhstan. (2025, December 25). *Higher education in the Republic of Kazakhstan (at the beginning of the 2025–2026 academic year).* https://stat.gov.kz/en/industries/socialstatistics/stat-edu-science-inno/publications/470854/

Burton, K. (2020, December 10). *Cheerful multiethnic students studying at table on terrace* [Photograph]. Pexels. https://www.pexels.com/photo/cheerful-multiethnic-students-studying-at-table-on-terrace-6146995/

Handshake. (n.d.). *Handshake for all job seekers.* https://joinhandshake.com/students/

Mishra, S. (2023, May 1). *A group of people sitting around a wooden table* [Photograph]. Unsplash. https://unsplash.com/photos/a-group-of-people-sitting-around-a-wooden-table-LCwo5opgr9M

United Nations Department of Economic and Social Affairs. (n.d.). *Goal 8: Decent work and economic growth.* https://sdgs.un.org/goals/goal8
