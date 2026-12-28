# The Bistro VI

The official marketing website for **The Bistro, Coffee and Eatery**, located in
Gallows Bay, Christiansted, St. Croix. The site presents the cafe menu,
business information, gallery, customer reviews, location details, and catering
inquiries.

Built with TanStack Start and React, the website is server-rendered and uses
section-based navigation on a single page. Ordering is handled by the cafe's
external Clover storefront; this application does not collect payments or process
orders.

## Features

- Responsive single-page cafe website
- Anchor navigation for menu, about, gallery, reviews, location, and contact sections
- Desktop and mobile navigation
- Clover online-ordering links
- Gallery with accessible photo dialogs
- Google Maps embed and directions
- Catering inquiry form that opens a pre-filled email draft
- SEO and social metadata
- Server-side rendering and Lovable error reporting

## Technology

- [React 19](https://react.dev/)
- [TanStack Start](https://tanstack.com/start) and [TanStack Router](https://tanstack.com/router)
- [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/) and [Lucide React](https://lucide.dev/)
- [Vitest](https://vitest.dev/) and Testing Library
- [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/)

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite will print the local URL after startup.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run build:dev` | Create a development-mode build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run format` | Format project files with Prettier |
| `npm test` | Run the Vitest test suite once |
| `npm run test:watch` | Run Vitest in watch mode |

## Project Structure

```text
public/                  Static images, icons, robots.txt, and web manifest
src/
  components/ui/         Reusable UI components
  lib/                   Error handling and utility helpers
  routes/
    __root.tsx           Document shell, metadata, and app providers
    index.tsx            Main single-page cafe website
  styles.css             Global styles
  test/                  Vitest setup and routing tests
  routeTree.gen.ts       Generated TanStack Router route tree
  router.tsx             Server and client router configuration
vite.config.ts           Lovable-compatible TanStack/Vite configuration
```

Do not manually edit `src/routeTree.gen.ts`; TanStack's build tooling generates
and maintains it.

## Configuration

The main site content and external links are defined in
[`src/routes/index.tsx`](src/routes/index.tsx). Important values include:

- `ORDER_URL`: Clover storefront used by every order button
- `MAP_URL`: Google Maps destination
- `photos`: cafe and menu imagery
- `navigation`: section links in the page header
- `categories`, `gallery`, and `reviews`: visible menu, gallery, and review content

The Google Map is embedded from a public Google Maps URL. The catering form uses
`mailto:` and does not submit data to a server.

## Testing and Validation

Run the routing test suite:

```bash
npm test
```

Before submitting a change, also run:

```bash
npm run lint
npm run build
```

## Production Build

Create the production build with:

```bash
npm run build
```

The build output is generated for the configured deployment target. The project
includes Cloudflare/Wrangler configuration and is designed to run as a server
rendered application.

## Lovable Project Notes

This repository is connected to Lovable. Database migrations, Lovable-managed
AI gateway settings, connectors, and secrets must be changed through Lovable
and not through handwritten source changes.

No database or environment variables are required for the current static,
single-page presentation. Do not add secrets to browser code or commit local
environment files.

## Cafe Information

**The Bistro VI**  
5030 Anchor Way, Suite 1, Gallows Bay  
Christiansted, St. Croix, USVI 00820

- Phone: [(340) 772-2435](tel:+13407722435)
- Email: [eat@thebistrovi.com](mailto:eat@thebistrovi.com)
- Facebook: [The Bistro USVI](https://www.facebook.com/thebistrousvi/)
- Instagram: [@the_bistro_vi](https://www.instagram.com/the_bistro_vi/)
- Hours: Monday-Friday 7:00 AM-3:00 PM; Saturday 8:00 AM-3:00 PM
- Sunday: Closed
