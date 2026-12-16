# NIO — Notes, Ideas & Observations

A minimalist Jekyll blog for GitHub Pages. The site works with GitHub Pages' built-in Jekyll build: you do not need to install software on your computer.

## Publish your blog

1. Unzip the download. Upload the **contents** of the `NIO-blog` folder, not the ZIP and not the folder itself, to the root of a new GitHub repository. The root should show `_config.yml`, `index.html`, `posts`, `_posts`, `_layouts`, `_includes`, and `assets` side by side. Keep the folder names and file names exactly as they are.
2. The simplest address is a user site: name your repository `your-username.github.io`, replacing `your-username` with your GitHub username in lowercase. With GitHub Free, use a public repository. You can also use a project repository with a different name.
3. Commit the uploaded files to the `main` branch.
4. In the repository, choose **Settings → Pages → Build and deployment**. Under **Source**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. The branch must already exist.
5. Wait for the build and open the address shown in Settings → Pages. For a user site this is `https://YOUR-USERNAME.github.io/`. A project site is normally `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. If it is not ready, check the repository's Actions tab for a build error.

For a project repository, edit `_config.yml` before publishing and set `baseurl: "/REPOSITORY-NAME"` using the exact repository name. For a user site named `your-username.github.io`, leave `baseurl` empty. The site uses Jekyll's `relative_url` filter for links and styles.

## Write a post

Each post lives in its own folder inside `posts/`. Put its Markdown file and an `images/` folder together, for example:

```text
posts/my-first-post/
├── article.md
└── images/
    ├── thumbnail.svg
    └── social-preview.jpg
```

1. In the repository, create `posts/my-first-post/article.md` and `posts/my-first-post/images/`. Use a lowercase, hyphenated folder name; keep the image files for this article in its own `images/` folder.
2. Begin `article.md` with front matter like this (use a real date and a unique URL):

```markdown
---
layout: post
title: "My first post"
category: "Notes"
description: "A short summary of my post."
topics: [maths]
is_post: true
date: 2026-12-16 00:00:00 +0300
permalink: /writing/2026/12/16/my-first-post/
thumbnail: /posts/my-first-post/images/thumbnail.svg
social_image: /posts/my-first-post/images/social-preview.jpg
social_image_alt: "A concise description of the social preview image"
---

Your writing goes here. **Bold** and *italic* work.

## A heading

More of your story.
```

Reading times are estimated automatically from the article body at 225 words per minute, rounded up to at least one minute. The featured story and article use the same estimate. For technical articles, optionally add `read_time: 12` (a positive whole number of minutes) to the front matter to override it. Removing the field returns to the automatic estimate. Estimates include words in code and equations, so adjust when useful.

Use an existing topic abbreviation from `topics.md`; readers see the full topic name. The `thumbnail` is optional. When you do not have a post-specific thumbnail, you can use the generic `/assets/images/default-post.svg` fallback if that file is present. In the article body, reference local images using Jekyll's `relative_url` filter, for example:

```liquid
![A description of the image]({{ '/posts/my-first-post/images/diagram.svg' | relative_url }})
```

Keep each post's social preview image in that post's `images/` folder (for example, `posts/my-first-post/images/social-preview.jpg`) and set `social_image` to its site path plus a meaningful `social_image_alt` in the article front matter. This keeps the article's share-card asset and metadata together.

For diagrams and other work you did not create, check the source's reuse terms first. Credit the creator, link to the source page and license, and note any changes; a short image caption is a good place for this. Keep images small and use local copies rather than hotlinking.

References are optional. Add them to the article's YAML front matter when you want a consistent References section after the body; each entry needs a plain-text `text` field and may have an `url`:

```yaml
references:
  - text: "Author, Title, publisher (year)."
    url: "https://example.org/source"
  - text: "Author, Title, publisher (year)."
```

The text is displayed as escaped plain text, not interpreted as Markdown. Only `http://` and `https://` URLs become links. NIO does not fetch sources or invent citations: verify each reference and URL yourself. Omit `references` entirely when there are none.

### Before publishing

- [ ] Give the post a non-empty, accurate `title` and a unique permalink.
- [ ] Add at least one valid topic abbreviation from `topics.md` in `topics`.
- [ ] Describe each meaningful image with non-empty alt text (`![A concise description](...)` or an HTML `alt` attribute). Use `alt=""` only for a genuinely decorative HTML image.
- [ ] If using `references`, check the citation details and URL; do not add sources you have not verified.
- [ ] Optionally run `python3 _scripts/check-posts.py` from the repository root. It checks title, topics and image descriptions in `posts/*/article.md`; it does not check factual accuracy, links or the remote GitHub Pages build.

3. Add the image files, then commit the folder to `main`. GitHub Pages rebuilds the site; marked posts appear in the writing and topic listings, and matching-topic related posts can link to each other. The supplied posts are examples, not Yusuf's published writing. The short introduction in `about.md` is editable too.

**Important:** these posts are ordinary Jekyll pages, not scheduled `_posts`. A future-dated page can still be opened directly at its permalink even if listing sections omit it until its date; setting a future date does not make it private or schedule publication.

### Unpublished samples

`posts/_drafts/` is a holding place for unpublished sample articles; Jekyll excludes this directory from the public site. A draft stored there cannot be published simply by setting `published: true`. To publish one, move it to `posts/<slug>/article.md`, move or add its post-specific images under `posts/<slug>/images/`, and complete the article's required publishing metadata and checklist first.

## Make it yours

- Edit `_config.yml` to change the title, tagline, description, name and owner details in the fixed header. YAML text containing `:` should be surrounded by quotes.
- Edit `about.md` to change your introduction.
- Add pictures to `assets/images/`. In a post, use a path that also works for project sites, for example: `![A description of the image]({{ '/assets/images/photo.jpg' | relative_url }})`. Upload the image file first and match its name exactly.
- Edit `assets/css/style.css` to change the design.

Official guides: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site and https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/adding-content-to-your-github-pages-site-using-jekyll

## Equations

NIO renders LaTeX-style equations in articles using MathJax. In Markdown, use two dollar signs for both inline and display mathematics. Inline equations sit within a sentence:

```markdown
The pressure is $$p = \rho R T$$ for an ideal gas.
```

For a displayed equation, put the delimiters on lines of their own, with blank lines before and after the block:

```markdown
$$
\dot{Q} = \frac{k A (T_1 - T_2)}{L}
$$
```

Do not put equation syntax inside backticks: that displays it as code instead. Normal `$` currency is not treated as math. Long displayed equations can be scrolled horizontally on narrow screens. MathJax loads from jsDelivr; the reader needs JavaScript and a connection to that service to see typeset equations. If it cannot load, the raw equation notation remains visible. Check equations in the published article and in print/PDF before sharing.

## Topics

Edit `topics.md` to add or change topics. Under `topics:` add a name for readers and a unique lowercase abbreviation for use in your post files:

```yaml
  - name: Fluid Mechanics
    abbreviation: fluids
```

In the front matter of a post, add one or more abbreviations:

```yaml
topics: [fluids, maths]
```

The topic names appear on the site, not the abbreviations. Use an existing unique name and abbreviation for each topic; changing an abbreviation requires updating posts that use it. Posts can have more than one topic. An abbreviation is not a secret: the repository source is public. Topic filtering works without JavaScript.

## Contact and comments

Change `email` in `_config.yml` to update the address used by the contact page and comment form. A comment opens the visitor's email application as a draft; the visitor must send it. Comments arrive privately by email and do not appear publicly on the blog. No comment data is stored on the site.

## Reading settings

Readers can choose Small, Normal, Large or Extra large article text. Normal matches the header navigation size at each screen width; the other choices are smaller or larger. Theme and text-size preferences are stored on the reader’s device, and Reset settings restores the defaults.

## Sharing articles

The Share article button opens the device's share menu when supported. Otherwise, it copies the article's canonical link. If copying is blocked, the link is shown for manual copying. Sharing requires JavaScript.

## PDF and ZIP downloads

For a post in `posts/my-post/article.md`, create a folder named `file` inside `posts/my-post/` and add either or both files with these exact lowercase names:

```text
posts/my-post/file/pdf.pdf
posts/my-post/file/zip.zip
```

Commit the actual PDF and ZIP to the repository. The post's Downloads section automatically enables each file independently after the site rebuilds. When the PDF is absent, readers can use **Print / save as PDF** to open the browser print dialog and choose a printer or save a PDF; JavaScript is required for the button, but browser print remains available without it. Missing ZIP files are marked unavailable. Actual downloads use the post title and corresponding extension. Article printing uses a clean, printer-friendly layout.

## RSS feed

The RSS feed is at `/feed.xml` under the site’s base URL. Readers can subscribe in a feed reader using the footer link. GitHub Pages regenerates it when the site builds, including dated `is_post: true` pages that are not in the future. Each item uses the post’s description and links to the full article. A future-dated post needs a rebuild after its date to appear in the feed; the date alone does not trigger a build. Set `url` in `_config.yml` to the site’s origin and `baseurl` to the project path so feed links are absolute.

## Link previews

The site adds social preview metadata automatically. It uses each post's title and description. For a preview image, add `social_image: /assets/images/my-preview.jpg` and `social_image_alt: "A short description of the image"` to the post's front matter, and commit the image to that path. Use a locally stored JPEG or PNG, ideally 1200 × 630 pixels. A locally stored JPEG or PNG `thumbnail` is used when `social_image` is not set. SVG, missing or unsupported images fall back to the NIO image, so the thumbnail is never a broken preview. Sharing apps decide how to display previews and may cache older ones.

## Article series

To connect published articles, add the same `series` name and a unique numeric `series_order` to each article's front matter. Example:

```yaml
series: "Game Development Mathematics"
series_order: 1
```

The article layout shows previous and next links in order. Future-dated posts are excluded until publication. Posts without series metadata are unchanged.
