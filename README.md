# NAU Course Planner

**Data-Driven Academic Planning & Product Decision Analysis**

Live site: https://miles-zmy.github.io/nau-course-planner/

An unofficial, static web tool that turns Northern Arizona University (NAU)
course catalog rules into an interactive prerequisite checker for Computer
Science and Mathematics courses. Tick the courses you have completed, and the
page highlights which courses you can take next and which are still locked.

> **Unofficial:** This project is not affiliated with Northern Arizona
> University. Always verify requirements in LOUIE and with your academic
> advisor.

## What it does

- **30 tracked courses** (20 CS + 10 MAT), plus **MAT 237** as an
  alternative to MAT 238 for MAT 239 — 31 course pages in total.
- **Eligibility checker:** mark completed courses and see, in real time,
  which courses become eligible next (green) and which remain locked (gray).
- **Per-course pages:** title, units, prerequisites, corequisites,
  pre/corequisites, minimum-grade rules, downstream courses it unlocks, and
  a link to the official catalog entry.
- **Shareable state:** progress is encoded in the page URL (`?done=...`), so
  a plan can be bookmarked or shared without accounts or a database.
- **SEO-ready static pages:** one indexable page per course, with sitemap,
  robots.txt, and canonical URLs.

## Screenshots

Homepage checker with completed courses marked — eligible courses highlight
in green, locked courses stay gray:

![Homepage checker](docs/screenshots/homepage-checker.jpg)

Eligibility across the mathematics sequence, including the MAT 237
alternative:

![Mathematics eligibility](docs/screenshots/eligibility-math.jpg)

A course page (CS 249) with prerequisites, unlocks, and the official
catalog source:

![CS 249 course page](docs/screenshots/course-cs-249.jpg)

## How it works

The whole product is a static site hosted on GitHub Pages — no backend, no
login, no tracking of student data.

| Piece | Implementation |
|---|---|
| Course data | `data/courses.json` — code, slug, title, units, official catalog URL |
| Prerequisite graph | `data/prerequisites.json` — prerequisites, corequisites, pre/corequisites, OR-alternative groups, minimum grades, unlocks |
| Tracked set | `data/tracked_courses.json` — the 30 tracked courses, the MAT 237 alternative, and the homepage priority order |
| Eligibility logic | Client-side JavaScript evaluates AND/OR prerequisite groups against the completed set; pre/corequisites may be satisfied in the same term |
| State | Completed courses serialized into the URL query string |

Data source: NAU Academic Catalog, catalog year **2026–2027**. Every course
record links back to its official catalog page so any rule can be audited
against the source.

## Skills demonstrated

- **Data modeling** — structuring catalog rules (AND/OR groups, corequisites,
  placement alternatives, minimum grades) into a queryable dependency graph.
- **Decision support** — converting static degree rules into an interactive
  "what can I take next?" tool.
- **Product analytics** — conducted a structured public-evidence audit to
  evaluate demand for a proposed feature against predefined investment
  criteria (not user-behavior analytics; the project has no users).
- **Evidence-based decision making** — pausing that feature when the audit
  did not meet the threshold, and reclaiming the remaining development
  budget. See [docs/decision-case-study.md](docs/decision-case-study.md).

## Limitations & maintenance

- **Status: maintenance only.** The site stays online; no new features are
  planned. Known data errors will be fixed if reported.
- "Eligible next" indicates eligibility under the prerequisite and
  corequisite rules modeled by this tool. It does not guarantee enrollment
  eligibility, course availability, or successful registration.
- Eligibility uses **tracked prerequisites only**. Alternatives outside this
  dataset (e.g. CYB 126, ITC 250, MAT 121), placement scores, major
  restrictions, and advisor overrides can also satisfy requirements.
- **No seat or schedule data.** Live seat availability is not included.
  During development, the project did not identify a publicly accessible,
  unauthenticated source for this information, so automated seat
  collection was abandoned rather than built on credential sharing.
- Catalog rules change by year; data reflects the 2026–2027 catalog and is
  not automatically updated.
- This tool has **no verified user base** and makes no claim of student
  adoption. It is a portfolio project, not an official advising product.

## Tests

Zero-dependency regression tests execute the production eligibility script
from `index.html` directly:

```
node tests/eligibility.test.js
```

## Repository layout

```
index.html          Homepage checker
courses/            31 static course pages
data/               courses.json, prerequisites.json, tracked_courses.json
docs/               Decision case study
tests/              Eligibility regression tests (zero-dependency)
sitemap.xml         Search-engine sitemap
robots.txt          Crawler rules
```
