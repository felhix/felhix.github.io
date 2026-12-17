---
name: check-site
description: Check the changed pages of netrunner.fr for broken links, missing image descriptions, wrong page titles and display problems. Use only when the user says that the work is ready to commit and push, or asks for a check. Don't use it after each edit.
---

# Check the site

Run this once, when the user says that the work is ready to commit and push, before committing. Skip it if no page, CSS, JS or image changed.

## 1. Choose the pages

- By default, the pages changed since `main`: `git diff --name-only origin/main` and `git status --short`.
- If `js/components.js` or `css/styles.css` changed, every page is affected: check the display of `index.html` and of one article.
- The whole site only if the user asks for it.

## 2. Check each page

Use commands for links and images rather than reading by eye: it is easy to miss one.

- **Links and images**: extract every `href` and `src` with `grep`.
  - Local files exist with exactly the same capitalization. Look for them in the output of `git ls-files -co --exclude-standard`, not with `ls`: macOS accepts the wrong capitalization, GitHub Pages doesn't.
  - `#anchors` match an `id` in the target page.
  - External links answer with `curl`. Some sites block robots (403, 429): list these as "to check by hand", not as broken.
  - If a page or an image was renamed or deleted, nothing on the site still points to the old name.
- **Link targets**: external links have `target="_blank"`, links to our own pages don't. Exception: on `html/ressources.html`, every resource has it.
- **Alt text**: each `<img>` has an `alt` that describes the image in French. Empty ones and placeholders such as "Card image cap" or "..." are problems.
- **`<head>`**: the `<title>`, description, `og:title` and `og:url` describe this page, and are not copied from another one. Compare them with the other pages: `grep -nE '<title>|"description"|og:title|og:url' index.html html/*.html`.
- **HTML**: each tag is closed by the right one (no `<h3>` closed by `</h2>`), and pages with `bi-*` icons load the Bootstrap Icons stylesheet.
- **Leftovers**: no `TODO`, raw notes or `{{...}}`. They are normal in an unfinished article: don't report them if the user is only saving a draft.
- **Display**: open the page at desktop and mobile widths if you have a browser. Nothing overlaps or overflows.

## 3. Report

1. List the problems, each with its file, line and a suggested fix. Separate those added by this branch from the older ones.
2. End with the status of every check, so that nothing is skipped silently. Write "OK" only for a check that you really did:

| Check | Status |
|---|---|
| Local links and images, capitalization | OK / problem / not checked |
| Anchors | |
| External links | |
| Link targets | |
| Alt text | |
| `<title>`, description and `og:` tags, compared with the other pages | |
| HTML tags | |
| Bootstrap Icons stylesheet | |
| Leftovers | |
| Display on desktop and mobile | |

Don't fix anything without the user's agreement. If the branch adds no problem, continue with the commit.
