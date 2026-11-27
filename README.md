# Pragati Senior Secondary School

The English-language informational website for **Pragati Senior Secondary School, Kandhla, Uttar Pradesh**. This repository contains the current **V2.6** website source and its authentic school assets.

**Live website:** https://pragati-school-six.vercel.app/

## Stack

- React, React Router and Vite
- Locally hosted Instrument Serif and DM Sans fonts
- Responsive CSS, Lucide icons and optimized WebP photographs
- Static deployment; no database, accounts, payments, analytics or enquiry-submission backend

## Run locally

Install a currently supported Node.js LTS release with npm. Open a terminal **inside the cloned repository**, alongside `package.json`, then run:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, normally **http://localhost:5173**. Keep that terminal running; opening `index.html` directly is not a supported way to run this React application.

If the command fails:

1. Confirm `node --version` and `npm --version` work.
2. Confirm your terminal is in the folder containing `package.json` and `package-lock.json`.
3. If port 5173 is occupied, stop the other server or run `npm run dev -- --port 5175` and open the newly printed URL.
4. Check the actual error output rather than repeatedly running the same command. `npm ci` needs access to the package registry.

## Build and preview

```sh
npm run build
npm run preview -- --port 5174
```

The production build is written to `dist/`. Its metadata allows indexing and generates `robots.txt` and `sitemap.xml` for the existing live domain.

For a review build that should **not** be indexed:

```sh
npm run build:preview
npm run preview -- --port 5174
```

Development and review HTML intentionally use `noindex, nofollow`. Do not publish a review build as the production release.

## What is included

- Home, Our School, Learning, Admissions, Gallery, Updates and individual stories
- Contact, Privacy and a not-found page
- Eighteen authentic school photographs and the authentic school logo
- Learning tabs, category filters, keyboard/touch photo viewers and shareable photo links
- FAQs, contact downloads, approved telephone/WhatsApp links and mobile contact controls
- An opt-in Google map with a fallback; it does not load until requested
- Reduced-motion support and responsive layouts
- The retained original/current homepage comparison at `/?preview=true`

V2.6 preserves the approved wide, portrait, circle and aligned-square compositions. Its focused refinements include an outside-transparent header logo, an outlined secondary admissions action, restrained sage accents, subtle campus-cover-only grading and semantic accessibility improvements.

## Project layout

```text
src/                    React pages, components, data and styles
src/data/               School copy, contact details, photo metadata and site routes
public/assets/          Optimized school photographs and logo assets
public/fonts/           Locally hosted font files
public/licenses/        Font and runtime notices
research/logo/          Authentic logo source and derivative provenance
scripts/                Portable QA scripts and logo-processing script
qa/                     Release test summary and instructions
vite.config.js          Vite and production/review metadata configuration
vercel.json             Static routing, including real HTTP 404 responses
```

`npm run format` formats the application source and configuration with Prettier.

## Content and publication safeguards

Use **Pragati Senior Secondary School** in website text. Historic signage and the authentic logo's inner “Pragati Public School” wording are preserved as part of the original artwork, not a different current school name.

**Do not publish unconfirmed institutional claims.** Board affiliation, actual class range and current admissions status are awaiting official confirmation. Fees, founding year, ratios, testimonials, statistics and unsupported dates must not be invented or inferred.

Keep the confirmed contact order:

1. **+91 89095 13642** — primary telephone and the only confirmed WhatsApp number.
2. **+91 63966 86320** — secondary telephone; WhatsApp use is not confirmed.

Photo publication permission was supplied by the project owner; independent ownership or licence verification is not claimed. See [PHOTO-CREDITS.md](PHOTO-CREDITS.md), [LOGO-SOURCE.md](LOGO-SOURCE.md) and [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). No new open-source licence is granted by this repository; third-party materials retain their respective terms.

## Quality checks

See [qa/REPOSITORY-TESTING.md](qa/REPOSITORY-TESTING.md) for the V2.6 verification summary and optional browser-test setup. Application source and public assets are carried over unchanged from the verified live release.

## Deployment and repository scope

The existing website remains hosted on Vercel. **Creating this repository does not connect it to Vercel or enable deployments on push.** Linking the repository to the existing Vercel project is a separate, explicit step; there is no need to create another project or buy a domain.

The source build is self-contained and does not depend on temporary transfer URLs. `vercel.json` contains the current route and 404 policy. If the production domain is changed later, update `src/data/site.js` and review all canonical/sitemap metadata first.

Credentials, dependencies, build output, caches, historical source backups, deployment-transfer packages, research-page captures and redundant QA screenshots are intentionally excluded. Never commit `.env` files, GitHub tokens or other credentials.
