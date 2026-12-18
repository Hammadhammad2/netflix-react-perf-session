# React Performance Session: Netflix-style Demo App

A deliberately slow, Netflix-style movie app built in React. I made it as the hands-on starting point for a company knowledge session on React and Next.js performance, which attendees rated **4.9 / 5**.

The session was based on real work: I used the same techniques to cut a production web app's page load (Largest Contentful Paint) from **8s to 3s**, over 60% faster.

![React](https://img.shields.io/badge/React%2019-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite%207-646CFF?style=flat&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router%207-CA4245?style=flat&logo=reactrouter&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

## Why this app exists

Most performance problems in React apps are not exotic. They are large images loaded too early, one big JavaScript bundle, and data fetched again on every visit. This app packs those common mistakes into a small, familiar UI, so a team can measure them, fix them one by one, and see the page get faster after each fix.

## What the app does

- A home page with a full-screen hero banner and a "Top trending" carousel of movies
- A movie detail page for each title
- Login and signup pages, so there are several routes to split
- Real movie data from the [TMDB API](https://developer.themoviedb.org/), so network latency is real too

## The performance problems built into it

| Problem | Where it lives | Why it hurts |
|---|---|---|
| A 4000 × 2250 hero image (about 1.1 MB) loaded straight away | `src/data/imageImports.js`, `src/components/Banner.jsx` | It is the largest element on screen, so it decides the Largest Contentful Paint |
| Every poster image loads at once, with no lazy loading or set sizes | `src/components/MovieCard.jsx` | Images below the fold compete with the hero image for bandwidth |
| All pages ship in one JavaScript bundle | `src/App.jsx` | Visitors download login, signup and detail code before they can see the home page |
| Minification and CSS code splitting are turned off | `vite.config.js` | The bundle is larger than it needs to be |
| Movies are fetched again on every visit, with no caching | `src/pages/HomePage.jsx` | Repeat visits wait on the network for data they already had |
| Every carousel page renders at once | `src/components/MovieGrid.jsx` | More DOM and more images than the user can see |

## How the session fixes them

1. **Measure first.** Run Lighthouse and look at the Performance panel in Chrome DevTools, then open the bundle report from `vite-bundle-analyzer` to see what ships.
2. **Fix the hero image.** Resize and compress it, serve a modern format, and preload it so the browser fetches it first.
3. **Lazy-load everything below the fold.** Add `loading="lazy"` and explicit sizes to the posters.
4. **Split the code by route.** Load the detail, login and signup pages with `React.lazy` and `Suspense`.
5. **Turn the build optimisations back on.** Enable minification and CSS code splitting in `vite.config.js`.
6. **Cache the data.** Keep movie data between visits instead of fetching it again every time.
7. **Measure again** after each step, and compare the Largest Contentful Paint.

## Run it locally

```bash
git clone https://github.com/Hammadhammad2/netflix-react-perf-session.git
cd netflix-react-perf-session
npm install
cp .env.example .env   # then add your free TMDB API key
npm run dev
```

Other scripts:

- `npm run build` builds the production bundle and generates a bundle report with `vite-bundle-analyzer`
- `npm run preview` serves the production build, which is the right place to run Lighthouse
- `npm run generate-images` downloads fresh placeholder images

## Project structure

```
src/
  api/moviesClient.js      TMDB API calls
  components/              Banner, MovieGrid, MovieCard
  data/                    Image imports and mock data
  pages/                   Home, Movie detail, Login, Signup
scripts/generate-images.js Downloads placeholder images
```

## Notes

- This is a learning project. It is not affiliated with or endorsed by Netflix.
- Placeholder images come from [Lorem Picsum](https://picsum.photos). Movie data comes from TMDB; this product uses the TMDB API but is not endorsed or certified by TMDB.

---

Built by [Hammad Naeem](https://github.com/Hammadhammad2) · [LinkedIn](https://www.linkedin.com/in/hammad-n-mern/)
