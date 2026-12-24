# Rational Endeavors

This repository is the static site for Rational Endeavors LLC. Astro builds the site. GitHub Pages publishes it at https://rwev.github.io/rational-endeavors/.

## Develop the site locally

1. Run `npm ci`.
2. Run `npm run dev`.
3. Open the local URL that the command prints. The path starts with `/rational-endeavors/`.

## Build the site

1. Run `npm run build`.
2. The static files are in `dist/`.
3. Run `npm run preview` to view the build on your machine.

## Add a document

1. Create a `.md` file in `src/content/docs/`.
2. Add this frontmatter:
   - `title` (text)
   - `description` (text)
   - `category` (text)
   - `order` (number)
   - `updated` (text, `YYYY-MM-DD`)
3. Write the document in Markdown under the frontmatter.
4. Save the file. The docs hub and the docs sidebar include the new document on the next build.
5. Link to another page with a relative URL. Example: `[Support](../support/)`.

## Add Google Search Console verification

1. Open `src/layouts/BaseLayout.astro`.
2. Find the Search Console comment in `<head>`.
3. Paste the verification `<meta>` tag from Google Search Console in that position.
4. Commit the file and push it to `main`.

## Deploy to GitHub Pages

A push to `main` starts `.github/workflows/deploy.yml`. You can also run that workflow manually (`workflow_dispatch`). The workflow builds the site and deploys `./dist` to GitHub Pages.

In the GitHub repository settings, set Pages to deploy with GitHub Actions.
