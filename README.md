# BHS Team Training — Operations Training App

A self-paced training app for onboarding anyone who helps run the business side
of **Beard's Home Services** — social presence, customer communication,
estimates, invoicing, time/expense tracking, and reviews.

It's built so a new team member can learn at their own pace, on any device, and
come back for a refresher anytime. This is BHS's internal training tool — it
keeps all of BHS's real systems, links, and people, and isn't tied to any one
individual, so it works for whoever comes on next.

## What's Inside

- **Workflow** (`/workflow`) — a visual flowchart of the full job pipeline:
  call/text → summary form → callback → schedule/request info → create lead →
  AI-assisted estimate → approve & send → convert to invoice → track
  time/income/expenses → final payment → 5-star Google review.
- **Phases** — 6 training phases (18 modules) from day-one setup through the
  tech stack. The access/login step is intentionally light ("baby steps") so a
  new person isn't handed every credential on day one — access grows as it's
  needed.
- **Simulation** — interactive, multi-step walkthroughs of real mock BHS jobs
  (Terry Webb's fence, a concrete patio, a bathroom remodel, a metal roof), each
  from first call to final review.
- **Task Reference** (`/reference`) — a searchable "owner's manual" of every
  recurring back-office task, with step-by-step SOPs and copy-ready Claude prompts.

## Tech Stack

- React + Vite
- Tailwind CSS v3
- React Router
- `localStorage` for progress (synced to a small Express endpoint so it survives
  redeploys / device switches)
- Deployable on Railway (or any Node host)

## Editing Content

- **Curriculum**: `src/data/curriculum.js` — phases and modules. Each module has
  `content` (an array of typed blocks) and a `checklist`.
- **Simulation**: `src/data/simulation.js` — practice scenarios.
- **Task Reference**: `src/data/referenceTasks.js` — categories, tasks, and the
  shared `LINKS` (BHS App, GMB, Facebook, review link, etc.).
- **Workflow flowchart**: `src/pages/Workflow.jsx` — the pipeline stages.

> Content gotcha: in the data files, any multi-line string must use `\n` escapes
> inside a normal string or a backtick template literal — never a raw line break
> inside `"..."`, which breaks the build.

## Not personalized to one trainee

This version refers to the trainee in the second person ("you") and uses a
`[your name]` placeholder in the phone/text scripts, so every new hire uses their
own name. Brian is named as the owner throughout (that's who the team works for).

## Run Locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm start        # serve the built app with the Express server
```

## Deployment (Railway or similar)

1. Push to the GitHub repo
2. Connect the repo in Railway
3. It builds on push (`npm run build`)
4. Start command serves `dist/` via `server.js` (`npm start`)
