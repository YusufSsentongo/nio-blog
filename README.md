# NIO — Notes, Ideas & Observations

A minimalist Jekyll blog for GitHub Pages. The site works with GitHub Pages' built-in Jekyll build: you do not need to install software on your computer.

## Publish your blog

1. Unzip the download. Upload the **contents** of the `NIO-blog` folder, not the ZIP and not the folder itself, to the root of a new GitHub repository. The root should show `_config.yml`, `index.html`, `_posts`, `_layouts`, `_includes`, and `assets` side by side. Keep the folder names and file names exactly as they are.
2. The simplest address is a user site: name your repository `your-username.github.io`, replacing `your-username` with your GitHub username in lowercase. With GitHub Free, use a public repository. You can also use a project repository with a different name.
3. Commit the uploaded files to the `main` branch.
4. In the repository, choose **Settings → Pages → Build and deployment**. Under **Source**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. The branch must already exist.
5. Wait for the build and open the address shown in Settings → Pages. For a user site this is `https://YOUR-USERNAME.github.io/`. A project site is normally `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. If it is not ready, check the repository's Actions tab for a build error.

For a project repository, edit `_config.yml` before publishing and set `baseurl: "/REPOSITORY-NAME"` using the exact repository name. For a user site named `your-username.github.io`, leave `baseurl` empty. The site uses Jekyll's `relative_url` filter for links and styles.

## Write a post

1. Open `_posts` on GitHub and select **Add file → Create new file** (or upload a Markdown file).
2. Name it `YYYY-MM-DD-your-title.md`, for example `2026-12-16-my-first-post.md`. The date must be valid. Jekyll normally does not publish future-dated posts.
3. Start the file with this front matter, including both lines of three dashes:

```markdown
---
layout: post
title: "My first post"
category: "Notes"
description: "A short summary of my post."
read_time: 4
---

Your writing goes here. **Bold** and *italic* work.

## A heading

More of your story.
```

4. Commit the file to `main`. GitHub Pages rebuilds your site. The newest post becomes the featured story, and all posts appear under Recent writing.

The supplied posts are examples, not Yusuf's published writing. Delete them or replace their contents. The short introduction in `about.md` is editable too.

## Make it yours

- Edit `_config.yml` to change the title, tagline, description, name and owner details in the fixed header. YAML text containing `:` should be surrounded by quotes.
- Edit `about.md` to change your introduction.
- Add pictures to `assets/images/`. In a post, use a path that also works for project sites, for example: `![A description of the image]({{ '/assets/images/photo.jpg' | relative_url }})`. Upload the image file first and match its name exactly.
- Edit `assets/css/style.css` to change the design.

Official guides: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site and https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/adding-content-to-your-github-pages-site-using-jekyll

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
