# denv.it

Denys Vitali’s personal site. React and Vite generate static HTML for the homepage,
`/about/`, and `/android/privacy/`. The [blog](https://blog.denv.it) lives separately.

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The homepage features selected blog posts, security research, and Linux ports
in `src/App.jsx`, with artwork in `public/images/`. The build pre-renders all routes in `scripts/render.jsx` and
writes `dist/`. GitHub Pages and the Caddy container both serve that directory.
