# Cakes To Bake

A responsive static website for **Cakes To Bake**, a home bakery making custom birthday, bento and kids' cakes. Visitors can browse the cakes and order through WhatsApp or Instagram.

## Features

- Cake gallery with category filters
- GSAP entrance and scroll animations, turned off for visitors who prefer reduced motion
- Responsive layout with a mobile-friendly menu
- Automatic light and dark themes
- WhatsApp and Instagram ordering links, plus a floating order button
- Description, share tags and bakery structured data

## Built with

HTML, CSS, JavaScript, [GSAP](https://gsap.com) 3.13.0 with ScrollTrigger (loaded from cdnjs), and Google Fonts. There is no build step.

## Project structure

```text
cakestobake-source/
├── index.html    Page content
├── style.css     Styles and themes
├── script.js     Filters and animations
└── images/       Cake photos, logo, favicons and web manifest
```

## Run locally

```bash
cd cakestobake-source
python -m http.server 4173
```

Open `http://localhost:4173`. An internet connection is needed for the fonts and animations.

## Update the content

**Add a cake:** put the photo in `images/`, then copy a `<figure class="pic">` block in `index.html`. Update the image path, `width`, `height`, `alt` text, caption and `data-cat`.

`data-cat` accepts `birthday`, `kids`, `bento` or `celebration`.

**Change the WhatsApp number:** search `index.html` for `919343620260` and replace every occurrence.

## Deploy with GitHub Pages

GitHub Pages can publish a branch only from `/ (root)` or `/docs`, so the simplest option is to move the site files to the root:

```bash
git mv cakestobake-source/* .
git commit -m "Move site to repository root"
git push
```

Then open **Settings > Pages**, choose **Deploy from a branch**, select the `Cakes` branch and `/ (root)`, and save.

After moving the files, skip the `cd` step when running locally.

Once the site is live, set `og:image` in `index.html` to the photo's full `https://` address so share previews can load it.
