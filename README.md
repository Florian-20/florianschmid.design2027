# florianschmid.design2027 (Nuxt Portfolio starter, kein Design)

Bare-bones Nuxt 3 + Nuxt Content v3 + Nuxt Studio setup. No styling has been
added on purpose — just structure and wiring, so you can plug your own design
in later.

## How it works

- Every project lives as one Markdown file in `content/projects/`.
- Each file's frontmatter (the part between `---`) is the structured data:
  title, summary, tags, links, cover image, etc. — this is exactly what
  Nuxt Studio's form editor will let you fill out visually.
- The body of the Markdown file (below the frontmatter) is the free-form
  write-up for that project.
- `content/projects/project-one.md` automatically becomes the page
  `/projects/project-one` — you never create or touch a `.vue` file per
  project. Add a new `.md` file, and a new subpage exists.
- The home page (`app/pages/index.vue`) queries all projects and lists them.
- The subpage template (`app/pages/projects/[slug].vue`) is the single
  template used to render every project.

## Folder structure

```
nuxt-portfolio/
├── app/
│   └── pages/
│       ├── index.vue           # home page — lists all projects
│       └── projects/
│           └── [slug].vue      # auto-generated project subpage template
├── content/
│   └── projects/
│       ├── project-one.md      # example project — fill these out / add more
│       └── project-two.md
├── public/                     # put images referenced by coverImage here
├── content.config.ts           # defines the "projects" collection schema
├── nuxt.config.ts
├── package.json
└── app.vue
```

## Adding a project

Create a new file `content/projects/my-project.md`:

```md
---
title: My Project
summary: One-line summary for the list view.
coverImage: /images/my-project.jpg
tags:
  - Nuxt
link: https://example.com
repo: https://github.com/you/my-project
order: 3
---

Full write-up goes here in Markdown.
```

That's it — `/projects/my-project` exists automatically, and it shows up on
the home page (sorted by `order`, lowest first).

To change what fields a project can have, edit the schema in
`content.config.ts` — Nuxt Studio's editor form updates automatically to
match.

## Running it locally

You need Node.js 18+ installed.

```bash
npm install
npm run dev
```

Open http://localhost:3000. You should see the home page listing the two
example projects, each linking to its own subpage.

## Using Nuxt Studio (the CMS)

Local editing works immediately, no extra config:

1. Run `npm run dev`.
2. A floating edit button appears in the bottom-left of the page.
3. Click it to open the visual editor and fill out project fields through a
   form (generated from the schema in `content.config.ts`) instead of editing
   Markdown by hand.
4. Changes save straight to your local files in real time.

To let non-technical editors update the **live/deployed** site (not just
local), you additionally need to:

1. Push this project to a GitHub repository.
2. Deploy it somewhere that supports SSR (Vercel, Netlify, NuxtHub, etc.) —
   a static export won't work for this, since Studio needs a server for
   authentication.
3. In `nuxt.config.ts`, uncomment the `studio.repository` block and fill in
   your GitHub `owner`/`repo`/`branch`.
4. Set up GitHub OAuth credentials for Studio (see
   https://nuxt.studio/setup for the current step-by-step, since OAuth app
   setup happens outside this codebase).
5. Once deployed, visit `/_studio` on your live site and authenticate to
   publish changes directly from production.

## Adding images

Drop image files into `public/images/` and reference them as
`/images/filename.jpg` in a project's `coverImage` field.

## Next steps (up to you)

- Add real content/styling — this starter intentionally has no CSS.
- Add an About/Contact page under `app/pages/`.
- Deploy (e.g. to Vercel or NuxtHub) once you're ready for the live Studio
  editing workflow.
