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
| `{{IMAGE}}`, `{{CARD}}`, `{{ARTIST}}`, `{{CARD_CODE}}`, `{{IMAGE_ALT}}` | The cover: see step 2 |
| `{{SECTION}}`, `{{SUBSECTION}}` | Headings. Repeat or remove these blocks as needed, and give each one a short, descriptive `id` |

## 2. Add the cover

Each article opens on a Netrunner card illustration.

1. **Art**: the user gives the image and the NetrunnerDB link of the card. Don't download art yourself. NSG's terms allow card art only to illustrate our own content, never as a full-resolution download.
2. **Check the card**: `curl -s https://netrunnerdb.com/api/2.0/public/card/<code> | jq '.data[0] | {title, illustrator}'`. Use that exact name and illustrator.
3. **Import it** with the `import-image` skill, as a cover. Name the file after the card: `key-performance-indicators.webp`.
4. **Don't crop it** unless the user asks, even when the card's frame or cost shows in a corner.
5. **Fill in the header**:
   - `image-credit`: `<Card>, par <Illustrator>`, linked to the card by `image-link`.
   - `image-alt`: `Illustration Netrunner, <Card> : ` followed by what the image shows, in French.
   - `image-position`: optional. If a face or the subject is cut off on desktop, move the crop, e.g. `image-position="50% 15%"`, and check again.

## 3. Write the content

- Read all the articles linked from `html/blog.html` first, for their tone and for the links in step 5.
- Write in French, in the same tone as the other articles. Don't take the tone from `spike.html`, which is a translation of someone else's guide.
- The user is the author: work from their notes and opinions, and ask when a section has none. Don't invent personal anecdotes or game advice.
- The hero already contains the `<h1>`, so start sections at `<h2>`.
- Keep the contents list (`<nav class="article-contents">`) in sync with the headings: one entry per `<h2>`, and per `<h3>` while the list stays short. Same text, and a link to its `id`. For a very long article, list only the `<h2>`.
- The "En bref" box is optional: a 2 or 3 sentence summary for readers in a hurry. Remove it if the user doesn't want one.
- Link a card to NetrunnerDB the first time it appears: `https://netrunnerdb.com/en/card/<code>`. Check that the code matches the card's name.
- Add other images with the `import-image` skill. Don't hotlink them from other sites.
- Show the user any text you write yourself before keeping it, and list typos for them to approve instead of fixing them silently.

### 3.1. Visual elements

The styles are in `css/redesign.css`. Use them to make lists and recurring patterns easier to read, not to decorate plain prose. Each needs the Bootstrap Icons stylesheet if it uses `bi-*` icons, which the template already loads.

| Element | Markup | Use it for |
|---|---|---|
| Summary box | `<div class="article-summary p-4 my-4">` with `<p class="article-label mb-2">Label</p>` | "En bref", "Ma sélection", "À propos de cet article" |
| Numbered steps | `<ol class="article-steps list-unstyled">` | Steps or principles in a set order. An `<h3>` inside a `<li>` becomes the step title |
| Cards with a tag | `<ul class="point-list accent-X">`, each `<li>` holding `<span class="point-badge">3x</span><span>text</span>` | A few cases of the same kind: 3x/1x/2x, banned/unbanned. An `accent-X` on one `<li>` changes its colour |
| Cards with an icon | Same, with `<i class="bi bi-coin" aria-hidden="true"></i>` in place of the badge | A few reasons or tips, each with an icon |
| Link cards | `<div class="resource-list resource-list-cards accent-X">` with `<a>` blocks, as in `html/battlebox.html` | Lists of decks or sites |
| Timeline | `<ol class="article-timeline list-unstyled">`, each `<li>` starting with `<span class="timeline-date">2017</span>` | A story told by dates, inside a summary box |
| Quote | `<blockquote class="blockquote">`, with `blockquote-long` for several paragraphs, and a `<footer class="blockquote-footer">` | Interviews and citations |
| Image | `<figure class="figure">` (see `import-image`) | Photos and charts |
| Warning | `<div class="alert alert-danger" role="alert">` | A warning that changes how to read the article |

Colours: `accent-blue`, `accent-teal`, `accent-green`, `accent-peach`, `accent-mauve`, `accent-red`, `accent-pink`, `accent-lavender`, `accent-yellow`. Use a different one for each group on the same page.

## 4. Add the card in `html/blog.html`

1. **Order**: cards are sorted by date, oldest first. Copy the last card and put the new one after it.
2. **Category**: use the one that fits, with its icon and colour. Ask the user before creating a new one.

| Category | Icon | Colour class | For |
|---|---|---|---|
| Introduction | `bi-signpost-2` | `accent-green` | Discovering the game, beginners |
| Stratégie | `bi-bullseye` | `accent-blue` | Playing better, banlists |
| Communauté | `bi-people` | `accent-red` | Meetups and local groups |
| Débrief | `bi-trophy` | `accent-peach` | Reports on tournaments and events |

3. **Summary**: write a short presentation in French, as long as the others: 1 to 3 sentences, 15 to 25 words, 140 characters at most. Say what the reader will find in the article, in the tone of the other cards. Propose it to the user with the category.
4. **Other fields**: update the title, the date (`16 septembre 2025` format), the image, its `alt` and the link to the article. The `alt` describes the image in French: don't keep "Card image cap".
5. **Image**: use a card-sized copy of the cover, made with the `import-image` skill: `<name>-card.webp`. Any shape works: the CSS crops card images to the same format.

## 5. Add internal links

Internal links have two goals:

- Give readers more context and make them want to keep exploring the site.
- Improve SEO.

So the more links, the better. The agent proposes and the user decides:

1. Propose at least 10 links, both from this article to the others and from the others to this one.
2. Show them in a numbered table: source page, sentence, link text, target page, and why the link is worth adding (what the reader gains by following it).
3. Wait for the user to accept or reject each link, then add only the accepted ones.

Use link text that describes the target page, not "ici" or "cet article".

## 6. Publish

Do this only when the user says that the article is ready.

1. Check that no placeholder, `TODO` or raw note is left in the page.
2. Check that every contents link reaches its heading, and that the cover credit names the right card and illustrator.
3. Check that the card in `html/blog.html` still matches the article, and set its date to the publication date.
4. In "Nos derniers articles" in `index.html`, copy the first card, put the copy first and remove the last card, so that the 4 newest articles are shown. These cards have no summary and no icons: change only the category tag and its colour, the title, the link, the date and the image, taken from `html/blog.html` with `../` removed from the paths.
5. Go through "Before committing" in `AGENTS.md`.
