# Christy Kingsley Portfolio

A multi-page personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router, and Formspree.

## 1. Requirements

- Node.js 22 or later
- npm 10 or later
- A Formspree account for the contact form

## 2. Install and run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## 3. Configure Formspree

1. Create a Formspree account.
2. Create a new form.
3. Copy the form ID from an endpoint such as `https://formspree.io/f/abcdwxyz`.
4. Create `.env` in the project root.
5. Add:

```env
VITE_FORMSPREE_FORM_ID=abcdwxyz
```

The form ID is a public client-side identifier, not a secret API key.

## 4. Build the production version

```bash
npm run build
npm run preview
```

## 5. Deploy to Render

### Option A: Use `render.yaml`

1. Push the project to GitHub.
2. In Render, create a new Blueprint.
3. Select the repository.
4. Add the environment variable `VITE_FORMSPREE_FORM_ID`.
5. Deploy.

### Option B: Create a Static Site manually

- Build command: `npm ci && npm run build`
- Publish directory: `dist`
- Rewrite rule: `/*` to `/index.html`
- Add `VITE_FORMSPREE_FORM_ID` in Render's environment settings.

## 6. Important privacy note

Do not publish a CV containing a home address, private phone number, or referees' personal contact details. Create a web-safe CV before adding a public download button.

## 7. Main files to edit

- `src/data/portfolio.ts`: portfolio content
- `src/pages/HomePage.tsx`: home page
- `src/pages/AboutPage.tsx`: about and education
- `src/pages/ExperiencePage.tsx`: work and achievements
- `src/pages/ProjectsPage.tsx`: projects
- `src/pages/ContactPage.tsx`: Formspree contact form
- `src/index.css`: global theme
