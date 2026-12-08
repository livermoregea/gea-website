# Annual acceptance page

Send families to `https://www.livermoregea.org/acceptance2031` for the Class of 2031. The year in a distributed URL stays fixed. The shorter `/acceptance` address temporarily redirects to the active cohort. The routes are unlisted and return `noindex, nofollow`. Anyone with the production link can open it.

## How the year is selected

The admissions cycle rolls forward on August 1 in `America/Los_Angeles`. The incoming class starts ninth grade the following calendar year and graduates four school years later, so the graduation year is the admissions cycle start year plus five. The 2026–2027 admissions cycle leads to the Class of 2031, whose freshman school year is 2027–2028. The Apply page had no shared date calculation. Its Expo and transfer dates were written as copy, and the existing application deadline module governs a separate deadline.

## Update each cohort

1. Add the next graduation year to the cohort table in `lib/acceptance-cohorts.ts`. Set its admissions start year and keep past entries.
2. Confirm the Expo title, start, end and location. Use ISO 8601 timestamps with the applicable Pacific offset. The page removes it at the configured end time. Undated outreach schools display only during their active admissions cycle. Leave unconfirmed fields blank.
3. Add confirmed registration dates, freshman course selections and the official four-year plan. Without a published registration window, the page directs families to their counselor. Review the district transfer and coordinator defaults and override them in that cohort if needed. Keep student records and contact details out of this public configuration.
4. Run the cohort tests, TypeScript check and production build. Verify the year-specific page on a protected preview, including the video start and pause controls, poster and links. Update the acceptance email with the approved, year-specific URL after production verification.

An unconfigured year has the welcome, general guidance and shared academy links. It omits events, course selections and plan URLs that have not been configured for that year.

## Release after manual approval

Review the feature branch diff against the latest production `main` and merge only the reviewed acceptance changes. Allow the Git-linked Vercel project to build `main` for production. Verify that `/acceptance` redirects to the active year, the year-specific URL is publicly accessible, and the page returns the robots header and metadata. Verify the official links with a signed-out browser before sending the email.
