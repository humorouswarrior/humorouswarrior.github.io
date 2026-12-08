# Portfolio

My personal site: **https://humorouswarrior.github.io/Portfolio/**

Built with [Next.js](https://nextjs.org) (App Router, static export) and
[React-Bootstrap](https://react-bootstrap.netlify.app). Every push to `main` is built and published
to GitHub Pages by [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000, with hot reload
npm run build        # static site in out/ (served from /Portfolio in production)
```

## Where things are

| Path | What |
|---|---|
| `lib/content.js` | All the text: hero, experience, projects, skills, links. Edit this to update the site. |
| `components/` | One component per section; `Reveal` animates sections into view, `Hero` types the headline. |
| `app/globals.css` | The theme: dark background, the amber-to-blue gradient, animations. |
| `public/img/` | Photo, background images and project media. |

The Cred Support Agent "Live demo" button appears once `CRED_DEMO_URL` in `lib/content.js` is set.
