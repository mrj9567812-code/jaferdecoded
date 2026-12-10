# Publishing an article on JaferDecoded

Your site is hosted on GitHub Pages. It is a static website, so publishing means adding an HTML article page to this repository. You do not need to install WordPress or a paid CMS.

## Files added

- `articles/ARTICLE-TEMPLATE.html` — copy this file for every new story.
- `article.css` — responsive styling for article pages.
- `article.js` — automatically calculates reading time and the footer year.

## Publish a new story

1. Open the `articles` folder in the GitHub repository.
2. Open `ARTICLE-TEMPLATE.html`.
3. Copy its complete contents.
4. In the `articles` folder, choose **Add file → Create new file**.
5. Give the new file a short, readable name, for example `quantum-computing-research.html`.
6. Paste the template and replace every `[PLACEHOLDER]` with your story's real information.
7. Write the article in clear, original language. Verify facts and link to the original research, announcement, or reporting.
8. Add a suitable image and use an accurate description in its `alt` attribute. Only use images you own, have permission to use, or that are properly licensed.
9. Commit the new file to the `main` branch. GitHub Pages will publish it automatically.

The article URL will look like:

`https://mrj9567812-code.github.io/jaferdecoded/articles/quantum-computing-research.html`

## Important SEO fields

For every article, update all of these:

- The HTML `<title>` with a clear, distinct headline.
- The meta description with a concise summary (usually around 150–160 characters).
- The canonical URL so it exactly matches the new page URL.
- The Open Graph and Twitter title, description, image, and URL.
- The article's published and modified dates in the meta tags and structured data.
- The NewsArticle JSON-LD headline, description, image, dates, and page URL.
- The visible headline, summary, category, date, image, and image caption.

Do not leave any square-bracket placeholders in a published article.

## Add the story to the homepage

After publishing the article page, open the repository's `index.html` file and add a new article card inside the element with `id="article-grid"`. Copy an existing `<article class="article-card">...</article>` card and update:

- `data-category` to one of: `AI`, `Security`, `Gaming`, or `Gadgets`.
- `data-search` with a few useful search terms.
- The image URL and its alt text.
- The category label, headline, summary, and reading time.
- Every link so it points to `articles/your-file-name.html`.

For example, if your new page is `articles/quantum-computing-research.html`, the card headline and image should link to that exact path.

## Before publishing checklist

- [ ] Headline accurately describes the story.
- [ ] Article is original, fact-checked, and not copied from another publisher.
- [ ] Sources are credited and linked.
- [ ] Image is licensed for your use.
- [ ] All placeholders have been replaced.
- [ ] SEO and social-sharing URLs point to the correct article.
- [ ] Homepage card links to the new article.
- [ ] The page looks good on desktop and mobile.

## A note about this setup

This is a beginner-friendly manual publishing workflow, not an automatic editor or admin dashboard. Each article is a separate HTML file. You can ask ChatGPT to prepare the article page and homepage card from your finished, fact-checked story, then add the files to GitHub.

## Use the Editorial Studio

Open `editor.html` in the published site to prepare an article page and homepage card. The studio can preview a story, save a draft in the current browser, export an HTML article, and copy a homepage card snippet. It is a client-side drafting aid only: it does not authenticate editors, upload files, or commit changes to GitHub. Keep it out of search results and do not enter secrets. To publish, review the exported HTML, add it under `articles/`, paste the card into `index.html`, and commit both files to `main`.
