# Aman Kumar’s portfolio

A Next.js App Router site with a server-rendered page, dynamically loaded React Three Fiber scenes, and locally hosted fonts and artwork.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open [localhost:3000](http://localhost:3000).

## Production

Run `npm run build` followed by `npm start` to preview the exported site at [localhost:8080](http://localhost:8080). Next.js generates self-contained HTML, scripts, fonts and images in `dist`. No Node.js server is needed in production.

The static site at [amankumar.online](https://amankumar.online/) uses the `main` branch. Use `npm ci && npm run build` as the build command and `dist` as the publish directory. Keep the build output out of Git.

## Browser tests

Run `npm run build` and then `npm test`. Playwright uses installed Chrome on Windows and bundled Chromium elsewhere. Use `npx playwright install chromium` if needed. A local test server starts on port 3124 by default. Set `PORTFOLIO_URL` to target an already running local build. Contact submissions are intercepted in the tests.

## Content

- Edit [src/data.js](src/data.js) for portfolio entries, destinations, credentials and dates. Edit [Hero.jsx](src/components/Hero.jsx) for social links.
- [Contact.jsx](src/components/Contact.jsx) uses the existing public Web3Forms access key. Set `NEXT_PUBLIC_WEB3FORMS_KEY` before building to override it. Never use a secret in a public environment variable.
- The [artwork notes](docs/artwork.md) cover the project artwork. The portrait uses the original `public/profile.jpg`. If the photo changes, update the shared crop and depth outline in `src/components/portrait.js` to match it.

## Interaction

Drag or tap the icons around the portrait to spin them. Select a tool in About to highlight it and rotate the metallic AK model. Click a featured project to open the original description, technology stack and highlights. Use swipe or the gallery controls on mobile. Press Escape to close the details. The footer motion setting and the operating system’s reduced-motion preference control animation. Offscreen scenes pause and the renderer can lower pixel density on slower hardware.
