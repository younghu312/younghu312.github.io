# Yang Hu portfolio

Static HTML, CSS and JavaScript for GitHub Pages at [yang-hu.com](https://yang-hu.com/).

## Local preview

Serve the repository root so that root-relative links, shared SVGs and folder URLs resolve correctly.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000/). The repository has no build step or package dependencies.

## Editing the site

| Page | Source |
| --- | --- |
| Introduction and illustrated navigation | `index.html` |
| Experience | `experience/index.html` and `work/*.html` |
| Research | `research/index.html` and research detail files |
| Projects | `projects/index.html` and project detail files |
| Education and personal background | `education/index.html` |
| GitHub Pages error page | `404.html` |

Edit each chapter summary and its detail page together. Each document includes its own title, description, navigation and contact links. Keep the active navigation item and canonical URL aligned with the page. Leave existing detail filenames in place to preserve bookmarks.

Shared layout, color and typography rules live in `assets/css/styles.css`. The drawings in `assets/figures/chapters.svg` appear on both the home and chapter pages. Theme persistence, the mobile menu and redirects from old homepage fragments live in `assets/js/main.js`.

## Before publishing

Check the four homepage links with a keyboard and a touch viewport. Reload a chapter directly, open a detail, then use Back and the YH link. Check both themes and reduced motion. Run `node --check assets/js/main.js` if Node is available and `git diff --check` for whitespace errors.
