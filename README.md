# Cakes To Bake

A responsive static website for **Cakes To Bake**, featuring custom cake creations, ordering information, bakery highlights, and customer-focused sections.

## Project Structure

```text
cakestobake-source/
├── index.html
├── style.css
└── images/
    ├── img-01.jpg
    ├── img-02.jpg
    ├── img-03.jpg
    ├── img-04.jpg
    ├── img-05.jpg
    ├── img-06.jpg
    ├── img-07.jpg
    ├── img-08.jpg
    └── img-09.jpg
```

## Preview Locally

Open `cakestobake-source/index.html` directly in a browser, or run a local static server:

```powershell
cd cakestobake-source
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Deploy with GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings** > **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the repository branch and `/ (root)` as the folder.
5. Move or copy the contents of `cakestobake-source` into the repository root, then commit and push.

Alternatively, configure a GitHub Actions workflow to publish `cakestobake-source` as the Pages source.

## Features

- Responsive desktop and mobile design
- Cake gallery with local image assets
- About and bakery highlights sections
- Instagram and WhatsApp ordering links
- Automatic light and dark color theme support
- Sticky navigation and a floating WhatsApp order button

## Technologies

- HTML5
- CSS3
- Responsive CSS layouts
