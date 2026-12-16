---
name: new-article
description: Create or finish a blog article on netrunner.fr. Use when the user wants to write, draft, complete or publish an article in html/.
---

# New article

## 1. Create the page

1. Copy `template.html` (next to this file) to `html/<slug>.html`. Don't start from an existing article: their `<head>` tags are often wrong.
2. Replace every `{{...}}` placeholder:

| Placeholder | Content |
|---|---|
| `{{TITLE}}` | Article title |
| `{{DESCRIPTION}}` | One or two sentences, specific to this article |
| `{{SLUG}}` | File name without `.html` |
| `{{IMAGE}}` | File name in `assets/`, the same image as the blog card |
| `{{SUBTITLE}}` | Line shown under the title in the hero |
| `{{SECTION}}`, `{{SUBSECTION}}` | Headings. Repeat or remove these blocks as needed, and give each one a short, descriptive `id` |

## 2. Write the content

- Read all the articles linked from `html/blog.html` first, for their tone and for the links in step 3.
- Write in French, in the same tone as the other articles. Don't take the tone from `spike.html`, which is a translation of someone else's guide.
- The user is the author: work from their notes and opinions, and ask when a section has none. Don't invent personal anecdotes or game advice.
- The hero already contains the `<h1>`, so start sections at `<h2>`.
- Keep the table of contents in sync with the headings: one entry per `<h2>` and `<h3>`, with the same text and a link to its `id`.
- Link a card to NetrunnerDB the first time it appears: `https://netrunnerdb.com/en/card/<code>`. Check that the code matches the card's name.
- Put images in `assets/`. Don't hotlink them from other sites.

## 3. Add internal links

Internal links have two goals:

- Give readers more context and make them want to keep exploring the site.
- Improve SEO.

So the more links, the better. Claude proposes and the user decides:

1. Propose at least 10 links, both from this article to the others and from the others to this one.
2. Show them in a numbered table: source page, sentence, link text, target page, and why the link is worth adding (what the reader gains by following it).
3. Wait for the user to accept or reject each link, then add only the accepted ones.

Use link text that describes the target page, not "ici" or "cet article".

## 4. Publish

Do this only when the user says that the article is ready.

1. Check that no placeholder, `TODO` or raw note is left in the page.
2. Add a card in `html/blog.html`: copy the last card, keep the list's current order, and update the category, title, date, summary, image, `alt` and all three links.
3. In "Nos derniers articles" in `index.html`, add the new article's card first and remove the last one, so that the 3 newest articles are shown. Use the same category, title, date, summary and image as in `html/blog.html`.
4. Go through "Before committing" in `CLAUDE.md`.
