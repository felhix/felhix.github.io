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
| `{{SUBTITLE}}` | Line shown under the title in the hero |
| `{{SECTION}}`, `{{SUBSECTION}}` | Headings. Repeat or remove these blocks as needed, and give each one a short, descriptive `id` |

## 2. Write the content

- Read all the articles linked from `html/blog.html` first, for their tone and for the links in step 4.
- Write in French, in the same tone as the other articles. Don't take the tone from `spike.html`, which is a translation of someone else's guide.
- The user is the author: work from their notes and opinions, and ask when a section has none. Don't invent personal anecdotes or game advice.
- The hero already contains the `<h1>`, so start sections at `<h2>`.
- Keep the table of contents in sync with the headings: one entry per `<h2>` and `<h3>`, with the same text and a link to its `id`.
- Link a card to NetrunnerDB the first time it appears: `https://netrunnerdb.com/en/card/<code>`. Check that the code matches the card's name.
- Add images with the `import-image` skill. Don't hotlink them from other sites.

## 3. Add the card in `html/blog.html`

1. **Order**: cards are sorted by date, oldest first. Copy the last card and put the new one after it.
2. **Category**: use the one that fits, with its color. Ask the user before creating a new one.

| Category | Color class | For |
|---|---|---|
| Introduction | `text-success` | Discovering the game, beginners |
| Stratégie | `text-primary` | Playing better, banlists |
| Communauté | `text-danger` | Meetups and local groups |
| Débrief | `text-warning` | Reports on tournaments and events |

3. **Summary**: write a short presentation in French, as long as the others: 1 to 3 sentences, 15 to 25 words, 140 characters at most. Say what the reader will find in the article, in the tone of the other cards. Propose it to the user with the category.
4. **Other fields**: update the title, the date (`16 septembre 2025` format), the image, its `alt` and the three links to the article. The `alt` describes the image in French: don't keep "Card image cap".
5. **Image**: it must be square and at least 300 px wide, or the card won't have the same height as the others. If the article's image isn't square, make a square copy with the `import-image` skill and use it only in the card.

## 4. Add internal links

Internal links have two goals:

- Give readers more context and make them want to keep exploring the site.
- Improve SEO.

So the more links, the better. The agent proposes and the user decides:

1. Propose at least 10 links, both from this article to the others and from the others to this one.
2. Show them in a numbered table: source page, sentence, link text, target page, and why the link is worth adding (what the reader gains by following it).
3. Wait for the user to accept or reject each link, then add only the accepted ones.

Use link text that describes the target page, not "ici" or "cet article".

## 5. Publish

Do this only when the user says that the article is ready.

1. Check that no placeholder, `TODO` or raw note is left in the page.
2. Check that the card in `html/blog.html` still matches the article, and set its date to the publication date.
3. In "Nos derniers articles" in `index.html`, add the new article's card first and remove the last one, so that the 3 newest articles are shown. Use the same category, title, date, summary and image as in `html/blog.html`.
4. Go through "Before committing" in `AGENTS.md`.
