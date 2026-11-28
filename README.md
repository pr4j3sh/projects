# projects

A living directory of [pr4j3sh](https://github.com/pr4j3sh) projects, fetched directly from the GitHub API. No manual project list.

## Live

- Site: https://pr4j3sh.github.io/projects/
- Source: https://github.com/pr4j3sh/projects

## How it works

`app.js` fetches `GET /users/pr4j3sh/repos` from the GitHub API at runtime, paginates results, and renders them with search/filter/sort. The repository list stays current without manual updates.

## Local development

Open `index.html` in a browser, or serve the directory:

```bash
python -m http.server 8080
```

## Deployment

Deployed via GitHub Pages (static). A GitHub Actions workflow is included at `.github/workflows/pages.yml`.

## Ecosystem

Part of the [pr4j3sh](https://github.com/pr4j3sh) ecosystem.
- [site](https://pr4j3sh.github.io/pr4j3sh/)
- [chat](https://chatw4j3.vercel.app/)
- [github](https://github.com/pr4j3sh)
