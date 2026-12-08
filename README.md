# StudentJob

StudentJob is an English-language SDU University startup prototype for students aged 18–25 in Kazakhstan. It demonstrates how to find part-time jobs and internships with transparent KZT pay and schedules that fit around classes. The project aligns with UN Sustainable Development Goal 8.

- [GitHub repository](https://github.com/ArlanLab06/studentjob)
- [GitHub Pages address](https://arlanlab06.github.io/studentjob/)
- [Academic project report](docs/PROJECT_REPORT.md)

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the `/studentjob/` URL printed by Vite.

## Features

- Twelve sample vacancies with dedicated URLs, desktop list and preview, mobile detail links, bookmarks, and keyword, location, type, schedule, experience, and KZT salary filters.
- Separate monthly and per-shift salary bands. Mark working hours in a weekly calendar, see overlap with listed shifts, and filter for a full shift you can work. Recommendations explain matches against skills, major, location, job type, availability, and experience requirements.
- Live CV preview, fictional autofill, progress tracking, and one-page A4 PDF download. CV fields and availability stay in memory and clear on reload.
- Simulated applications, duplicate prevention, sample history, and status filtering. Job IDs and submission timestamps stay in the browser.

## Build and test

```sh
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser suite serves the production build at `/studentjob/`. Set `STUDENTJOB_BROWSER=chrome` to use an existing Chrome installation or `STUDENTJOB_TEST_URL` to test a deployed build.

Select **GitHub Actions** under **Settings → Pages → Build and deployment** when setting up the repository. The Pages workflow runs the unit tests, production build, and Chromium browser tests before publishing on pushes to `main`. Hash routing supports direct links such as `/studentjob/#/jobs/barista-assistant`.

Hero photo by [Keira Burton on Pexels](https://www.pexels.com/photo/cheerful-multiethnic-students-studying-at-table-on-terrace-6146995/), under the [Pexels License](https://www.pexels.com/license/). Campus photo by [Sanket Mishra on Unsplash](https://unsplash.com/photos/a-group-of-people-sitting-around-a-wooden-table-LCwo5opgr9M), under the [Unsplash License](https://unsplash.com/license). Both photographs illustrate campus life.
