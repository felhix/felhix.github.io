---
name: import-image
description: Import an image into netrunner.fr from a URL or a file, reduce it to a very small WebP and save it in assets/. Use when the user gives an image to add to the site, or asks to replace or reduce one.
---

# Import an image

Goal: under 100 KB for graphics (charts, logos, scans of Netrunner cards), under 250 KB for photos and illustrations, and still sharp on the page.

## 1. Get the original

- **URL**: download it to a temporary folder, never to the repository: `curl -sL -o <tmp>/original "<url>"`.
- **File**: use its path. If the user pasted an image into the chat and you have no file, ask for its path or URL.
- Check that it is really an image: `magick identify <file>`. A web page or an error is not.

## 2. Choose the name

- Lowercase, with hyphens, without spaces or accents, and describing the content: `casa-rius.webp`, not `IMG_2041.webp` or `Casa Rius.JPG`.
- If the name already exists in `assets/`, ask before overwriting it.

## 3. Reduce it

```bash
magick <original> -auto-orient -strip -resize '1200x>' -quality 80 assets/<name>.webp
```

- `-auto-orient` keeps phone photos the right way up.
- `-strip` removes hidden data, such as the GPS position of a photo.
- `1200x>` limits the width to 1200 px and never enlarges a small image.
- **Article cover** (the illustration at the top of a page): use `1920x>`. The goal is 250 KB, as for photos. Painted art with a lot of grain can be heavy: lower the quality step by step, down to 65.
- **Blog card image**: a copy of the cover with `600x>`, saved as `<name>-card.webp`. Don't crop it: the CSS crops card images to the same format.
- **Never commit the original**: only the reduced copy goes in `assets/`.
- Still over the goal? Try `-quality 70`, or 65 for a cover. If that is not enough, show the result to the user and ask before reducing it further.
- **SVG**: copy it as it is. **Animated GIF**: ask the user, because the result can stay heavy.
- If `magick` is missing, try `convert` with the same options (ImageMagick 6, common on Linux). If there is neither, ask the user before installing anything.

## 4. Check and report

- Look at the result: nothing is blurry, and any text is still readable.
- Tell the user the file name, and the size before and after.
- If the image comes from someone else (artist, website), ask who to credit, unless the credit is already in the image.

## 5. Put it on a page

Only if the user said where it goes. Otherwise, give them this block:

```html
<figure class="figure text-center d-block">
  <img src="../assets/<name>.webp" class="figure-img img-fluid rounded" alt="Description of the image, in French">
  <figcaption class="figure-caption">Légende, crédit</figcaption>
</figure>
```

When it replaces an image that nothing uses any more, suggest deleting the old file.
