# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Cursor, Copilot...) working in this repository.

Static website of the French Netrunner community, served at `www.netrunner.fr` by GitHub Pages. It is also a blog: each article is a page in `html/`, linked by hand from `html/blog.html`.

## 1. Rules

- **Stay static**: plain HTML and CSS. No build tool, static site generator, CMS or package manager.
- **Bootstrap first**: use a Bootstrap component or utility class before writing custom CSS or JS.
- **Bootstrap version**: 5.3.3 from the CDN, for both the CSS and the JS bundle. Pages that use `bi-*` icon classes also need the Bootstrap Icons stylesheet.
- **Shared header and footer**: `<site-header>` and `<site-footer>` come from `js/components.js`. Edit the nav, hero and footer there, and use that file for nothing else.
- **Relative paths**: `index.html` uses `css/`, `js/` and `assets/`. Pages in `html/` use `../css/`, `../js/` and `../assets/`.
- **Links**: external links open in a new tab (`target="_blank"`), links to our own pages don't. Exception: on `html/ressources.html`, every resource opens in a new tab.
- **French content**: the site's text is in French, with `lang="fr"` on `<html>`.
- **Agenda**: events are hardcoded in `index.html`.
- **Domain**: never edit `CNAME`.
- **Suggestions**: point out improvements and the standard way to do things, but don't implement them unasked.

## 2. Skills

Skills are in `.agents/skills/<name>/SKILL.md`. Your tool may not load them by itself, so before starting a task listed here, read its file and follow it:

| Task | Skill |
|---|---|
| Write, draft, complete or publish a blog article | `.agents/skills/new-article/SKILL.md` |
| Add an image to the site, from a URL or a file, or reduce one | `.agents/skills/import-image/SKILL.md` |
| Update the agenda on the homepage, or add, change or remove an event | `.agents/skills/update-agenda/SKILL.md` |
| Check the changed pages, only when the user says that the work is ready to commit and push | `.agents/skills/check-site/SKILL.md` |

When you add a skill, put it in `.agents/skills/` and add it to this table.

## 3. Git

Read `CONTRIBUTING.md` before your first commit, and follow it for branches, commit messages and pull requests. In addition:

- `main` is production: everything that lands on it is deployed. Never push to it directly, and merge a pull request only when the user asks for it.
- Other people contribute, so pull `main` before creating a branch.
- Write commit messages in English.
- Don't mix article content with site fixes.
- Fill in `.github/pull_request_template.md` for each pull request.
- Commit unfinished articles early on their own branch, so that they are not only on one computer. Merge the branch only when the article is ready.

## 4. Before committing

- When the user says that the work is ready to commit and push, and pages changed, follow the `check-site` skill first. Don't run it after each edit.
- Tell the user plainly what you did not check.
