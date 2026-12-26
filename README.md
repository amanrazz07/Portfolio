# Aman Kumar’s portfolio

A Next.js App Router site with a server-rendered page, a dynamically loaded React Three Fiber monogram, and locally hosted Preahvihear and Poppins fonts.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev`. Open [localhost:3000](http://localhost:3000).

## Production

Run `npm run build` followed by `npm start` to preview the exported site at [localhost:8080](http://localhost:8080). Next.js generates self-contained HTML, scripts, fonts and images in `dist`. No Node.js server is needed in production.

The static site at [amankumar.online](https://amankumar.online/) uses the `main` branch. Use `npm ci && npm run build` as the build command and `dist` as the publish directory. Keep the build output out of Git.

## Browser tests

Run `npm run build` and then `npm test`. Playwright uses installed Chrome on Windows and bundled Chromium elsewhere. Use `npx playwright install chromium` if needed. A local test server starts on port 3124 by default. Set `PORTFOLIO_URL` to target an already running local build. Contact submissions are intercepted in the tests.

## Content

- Edit [src/data.js](src/data.js) for portfolio entries, destinations, credentials and dates. Edit [TechStack.jsx](src/components/TechStack.jsx) for tool names and icons.
- [Contact.jsx](src/components/Contact.jsx) uses the existing public Web3Forms access key. Set `NEXT_PUBLIC_WEB3FORMS_KEY` before building to override it. Never use a secret in a public environment variable.
- The [artwork notes](docs/artwork.md) document the illustrations, prompts and project covers. The laptop avatar is also used in the social preview.

## Interaction

Select the avatar to go to About. Open Learn more on each experience card for the original details, scores and badges. Select a tool in Skills to highlight its connection and spin the AK monogram. Open a featured project to see its stack and highlights. Use the arrow keys within the project gallery, or swipe between projects on a phone. Contact Me opens the message form. Escape closes either dialog. The footer motion setting and the operating system’s reduced-motion preference control animation. The WebGL scene pauses offscreen and lowers pixel density on slower hardware.
