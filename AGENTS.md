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
- The flagship project is ZBOŻOWA, the owner's own grain coffee brand
  (Instagram: @zbozowakawa).

## How the site works

Plain static site. No framework, no build step, no dependencies.

| File | What it is | When to edit |
|---|---|---|
| `content.js` | All text, links, projects, experience, skills | Almost every change |
| `styles.css` | Colors, fonts, layout | Only when the owner asks to change the look |
| `render.js` | Turns `content.js` into HTML | Only when adding a new kind of section or field |
| `index.html` | Page skeleton, `<head>` tags | Rarely |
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

## Preview before publishing

Open `index.html` in a browser (`open index.html` on a Mac). It works without a
server. Check the page on a narrow window too (phones). Show the owner the
result and get an OK before publishing larger changes.

## Publishing

The site is hosted on GitHub Pages from the `main` branch, root folder. Every
push to `main` goes live in about a minute.

```bash
git add -A
git commit -m "Short description of the change"
git push
```

Then check the live site (URL is in `README.md`). If the push is rejected,
run `git pull --rebase` first and push again. Never force-push.

The repository must stay **public**: GitHub Pages on a free account does not
serve private repositories. Never change its visibility.

## Don't

- Don't add frameworks, build tools, npm packages or trackers. Keep it plain.
- Don't commit secrets, passwords, home address or phone numbers.
- Don't delete content without the owner asking for it.
