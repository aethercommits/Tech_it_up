# AI Engineer Academy

A responsive, hands-on AI engineering course built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Prism.js. The curriculum contains 23 sequenced lessons and 14 guided portfolio builds, from computer basics through generative AI systems and career preparation.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build and local production preview:

```bash
npm run build
npm run start
```

`npm run typecheck` runs the TypeScript compiler without emitting files.

## Deploy to Vercel

1. Push this project to a Git provider connected to Vercel.
2. Import the repository in Vercel and leave the framework preset as **Next.js**.
3. Use Node.js **20.x or newer**. The build and install commands are already configured in `vercel.json`.
4. Deploy. The site needs no environment variables for its default features.

The Next.js frontend and tutor endpoint deploy to Vercel. Learner progress and notes are stored in the visitor's browser. The included FastAPI service is a separate, optional local-development backend; it is not deployed by Vercel.

## What is included

- **A 23-lesson learning path:** simple-first explanations, analogies, animated and clickable diagrams, sequenced unlocks, examples, editable code, practice questions, mini-projects, interview prompts, and summaries.
- **Fourteen guided builds:** each has a project outline, architecture steps, a checklist, starter code, and portfolio deliverables.
- **Interactive practice:** gradient descent, transformer attention, a tunable neuron, quizzes, and flashcards.
- **Learning tools:** bookmarks, personal notes, search, achievements, XP, streaks, a skill radar, dark/light mode, print-to-PDF, and keyboard shortcuts.
- **Responsive interface:** keyboard-accessible controls, mobile navigation, a web app manifest, and production offline caching for visited pages.
- **A built-in study tutor:** offers lesson-aware explanations, code review, examples, quizzes, and project prompts without sending questions to an external AI provider.

## Python playground and optional backend

The default playground uses a small browser-side Python teaching runtime for common beginner patterns. It works without a Python installation and does not send entered code to a server. It is intentionally not a general-purpose or security boundary for running arbitrary third-party code.

For private local development, the optional FastAPI backend can be installed and started separately:

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r backend\requirements.txt
npm run backend
```

The FastAPI code-execution endpoint is a restricted teaching sandbox, **not an isolation boundary**. Do not expose it to the public internet or use it to run untrusted code. The Vercel deployment does not call or expose this endpoint.

## Project map

- `pages/` — Next.js pages and the tutor API route
- `components/` — shared navigation, lesson visuals, quiz, and code playground
- `animations/` — motion-enhanced academy illustrations
- `lessons/` — lesson content, curriculum, and flashcards
- `projects/` — guided project data
- `hooks/`, `utils/`, `api/` — progress, theme, local runtime, storage, and API helpers
- `backend/` — optional FastAPI development service
- `database/` — backend schema and sample data
- `public/`, `styles/`, `assets/`, `frontend/` — PWA files, visual system, and shared design assets

## Learner data and privacy

Progress, bookmarks, notes, quiz scores, and flashcard state stay in local browser storage. Clearing site data removes them. There is no account or cross-device sync in this starter. The built-in tutor uses a first-party Next.js endpoint with local study guidance; add an external AI provider only after configuring server-side secrets, privacy disclosures, rate limits, and abuse controls.
