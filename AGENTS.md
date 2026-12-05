# Instructions for coding agents

This repo is a personal portfolio website of a high school student from Poland.
The owner is not a programmer and makes every change by asking a coding agent
(Claude Code, Codex, Cursor and similar). Your job is to make the change they
ask for safely, show them the result, and publish it.

## Context

- The site is a portfolio of projects and experience. It is linked from a CV
  and from university applications (University of Amsterdam: Global
  Communication Science, Media and Culture), but it is a general portfolio,
  not an application essay. Keep it neutral and reusable.
- The site is in English. Talk to the owner in Polish unless they write in
  another language.
- Keep the two current projects distinct: Who Gets the Airtime? (academic research) and ZBOŻOWA (grain coffee entrepreneurship). Each has its own page and visual identity.

## How the site works

Plain static site. No framework, no build step, no dependencies.

| File | What it is | When to edit |
|---|---|---|
| `content.js` | All text, links, projects, experience, skills | Almost every change |
| `styles.css` | Colors, fonts, layout | Only when the owner asks to change the look |
| `render.js` | Turns `content.js` into HTML | Only when adding a new kind of section or field |
| `index.html` | Page skeleton, `<head>` tags | Rarely |
| `airtime.html` | Political media research case study | Research project changes |
| `zbozowa.html` | Dedicated coffee brand page | Coffee project changes |
| `assets/` | Images (and a PDF CV, if any) | When adding pictures or files |

Rules for `content.js`:
- It is a JavaScript object, so keep commas, quotes and brackets valid. After
  every edit, run `node -e "global.window={};require('./content.js');console.log(Object.keys(window.SITE))"`
  to check it still parses.
- An empty list `[]` or empty string `""` hides that section or field.
- Lines with `// TODO:` mark information still missing. When the owner gives
  you that information, fill it in and delete the TODO line.
- Keep the comments in Polish; they are notes for the owner.

## Writing rules

- Never invent facts: numbers, dates, awards, results, quotes. If something is
  missing, ask the owner, or leave a `// TODO:` comment. A short true sentence
  beats an impressive made-up one.
- Write like a confident 18-year-old, not like a LinkedIn post: concrete, short
  sentences, active voice, specific numbers when the owner provides them.
- No middle dots (·) or other decorative separators between fragments. Use
  plain sentences or commas.
- Readers usually don't speak Polish. Explain every Polish name, slogan or
  term the first time it appears (e.g. "Czekolada (Chocolate)"), and say
  when a linked page is in Polish.
- Projects are ordered most important first. Each project should answer: what
  is it, what did I do, what happened (results), what did I learn.

## Common tasks

- **Add a project or experience:** copy the commented template in `content.js`,
  fill it in, keep the most important item on top.
- **Add an image:** save it in `assets/` with a short lowercase name without
  spaces or Polish letters (e.g. `assets/zbozowa-paczka.jpg`), keep it under
  about 500 KB (resize with `sips -Z 1600 file.jpg` on a Mac), and set the
  project's `image` field (one large picture) or add it to the project's
  `gallery` list (small grid of pictures with captions).
- **Current ZBOŻOWA photos** in `assets/zbozowa-*.jpg` are low resolution
  screenshots of Instagram. If the owner provides originals, replace the files
  under the same names.
- **Change colors or fonts:** edit the variables at the top of `styles.css`.
  Check that text stays readable in both light and dark mode.
- **Make the site visible on Google:** remove the `<meta name="robots" content="noindex">`
  line in `index.html`. Only do this when the owner asks.

## Mandatory visual verification — every change

- Before editing, inspect the current site and relevant files. After editing, check JavaScript syntax and render the changed pages in a real browser, using a local preview or a preview branch where available.
- Inspect actual screenshots or rendered pages at desktop and mobile widths (approximately 1440 and 390 px), including light and dark mode where supported. Check spacing, typography, overflow, contrast, image loading, chart labels and values, navigation, console errors and broken links. Verify both project pages remain separate and existing content is intact.
- Fix defects and repeat the checks. For larger changes, show the owner the proposed design and obtain approval before publishing.
- After publishing, open the live site and each changed URL; repeat visual and navigation checks. A successful commit, HTTP response or source-code read alone is not visual verification.
- If browser or screenshot access is unavailable, explicitly report which checks could not be completed. Never claim the appearance was verified without seeing the rendered output. Request an appropriate preview or screenshots if necessary. Do not mark the work fully verified until visual checks pass.
- Apply the same rule to CV changes: inspect the rendered document or exported PDF before and after editing, including page breaks, typography and clickable links. Preserve layout; fix regressions and recheck.

## Publishing

The site is hosted on GitHub Pages from the `main` branch, root folder. Every
push to `main` goes live in about a minute.

```bash
git add -A
git commit -m "Short description of the change"
git push
```

Then check the live site at https://igor-urbaniak.github.io/ and follow the mandatory visual verification procedure above. If the push is rejected,
run `git pull --rebase` first and push again. Never force-push.

The repository must stay **public**: GitHub Pages on a free account does not
serve private repositories. Never change its visibility.

## Don't

- Don't add frameworks, build tools, npm packages or trackers. Keep it plain.
- Don't commit secrets, passwords, home address or phone numbers.
- Don't delete content without the owner asking for it.

## Working with GitHub and Google Docs together

- Use the connected GitHub integration for repository reads and authorized writes. Repository: `igor-urbaniak/igor-urbaniak.github.io`, branch `main`. Read current files and SHAs before editing, preserve unrelated changes, prefer a coherent commit, and verify the resulting branch. If access fails (403/404), distinguish missing files from missing permissions; ask the owner to authorize the integration only when necessary. Never claim a write succeeded without confirmation.
- Use the connected Google Drive / Google Docs integration to find the folder named Aplikacja na studia and the native document Resume. The current CV has two tabs/versions; inspect both before editing. The folder also contains the presentation Who Gets the Airtime.pptx, a source for the research project. Confirm current file identity rather than assuming older CV links point to the same document.
- Read the CV and relevant source materials before adding or revising portfolio facts. Keep dates, roles, project names and individual versus group contributions consistent. Flag contradictions to the owner rather than inventing details. Do not publish private documents, personal details or third-party names without authorization.
- Maintain dedicated project URLs: https://igor-urbaniak.github.io/airtime.html and https://igor-urbaniak.github.io/zbozowa.html. Keep original assets and adapt research charts faithfully from the presentation, with units, denominators, sources and limitations. Do not mix the two projects.
- Whenever either the CV or portfolio changes, review both for useful cross-references. First publish and verify any new destination pages. Use native Google Docs hyperlinks as visible project references (e.g. ↗ View project — Project name) next to the relevant description in both CV versions. Make scoped edits with fresh document ranges and revision guards; preserve wording and formatting unless a change was requested. Read back the changed ranges and visually inspect the document or exported PDF. Test each hyperlink destination.
- Finish with a Polish summary of changes, links to the affected pages and document, and an honest account of verification results, blockers and any assumptions. Do not claim completion for checks that were not performed.

## CV layout and coordination — mandatory

- Treat the CV and portfolio as complementary application materials. On every update to either, inspect the other for relevant direct links, missing supporting evidence and inconsistencies. The CV summarizes achievements; the portfolio expands them with evidence, visuals, methods and results. Proactively add useful links to specific portfolio pages in both CV versions when relevant. Avoid redundant links, unsupported claims and private material.
- Each CV version must fit exactly one A4 page. Keep EDUCATION above EXPERIENCE, preserve all existing descriptions, and retain the original font families and visual identity. Do not solve pagination by excessively shrinking or compressing text. Balance margins, spacing and layout to use the available page naturally, without large unnecessary blank areas.
- Maintain a visible PORTFOLIO section with the homepage link. Use compact, clearly recognizable linked project labels with an arrow; place them at the end of the relevant description on the same line when space permits, otherwise use a separate line rather than awkward wrapping. Keep links clickable in the exported PDF.
- After every CV edit export and inspect both versions visually, confirm one page per version, check all descriptions and links, and correct layout defects before reporting completion.

## Technical problem-solving

- Do not stop after a single ordinary technical error. Diagnose it, refresh state or revision identifiers where relevant, correct parameters, retry appropriately, and consider supported alternative methods. Verify the result before reporting success. Ask the owner only when a genuine blocker remains or their input or authorization is necessary. Respect security restrictions; never bypass safeguards. Report any remaining limitations accurately.
