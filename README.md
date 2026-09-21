# Unipod

A one-page demo site for a fictional startup incubator, used to deploy and test the Swift Agents chatbot widget. The site content is placeholder; the point is to give the widget a realistic page to live on.

Built with Next.js 16 (App Router), React 19 and Tailwind CSS 4.

## Getting started

Install dependencies and run the dev server:

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## Swift Agents widget

The widget script is loaded in [src/app/layout.tsx](src/app/layout.tsx) via `next/script`. It reads its configuration from environment variables. Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_SWIFT_AGENTS_COMPANY_ID=your-company-id
NEXT_PUBLIC_SWIFT_AGENTS_API_KEY=your-api-key
```

| Variable                              | Description                               |
| ------------------------------------- | ----------------------------------------- |
| `NEXT_PUBLIC_SWIFT_AGENTS_COMPANY_ID` | Passed to the widget as `data-company-id` |
| `NEXT_PUBLIC_SWIFT_AGENTS_API_KEY`    | Passed to the widget as `data-api-key`    |

Notes:

- If either variable is empty, the widget is not loaded.
- Restart `bun dev` after changing `.env.local`.
- Both values end up in the page source, since the widget reads them in the browser. Only use a client-safe key.
- `.env.local` is gitignored. Do not commit it.

## Project structure

- [src/app/page.tsx](src/app/page.tsx): the whole site (nav, hero, programs, FAQ and so on). All content is inline at the top of the file.
- [src/app/layout.tsx](src/app/layout.tsx): root layout, metadata and the widget script.
- [src/app/globals.css](src/app/globals.css): Tailwind import and theme colors (accent is `#5b4bff`).
- [src/app/icon.svg](src/app/icon.svg): favicon, same mark as the nav logo.

## Scripts

| Command         | What it does               |
| --------------- | -------------------------- |
| `bun dev`       | Start the dev server       |
| `bun run build` | Create a production build  |
| `bun start`     | Serve the production build |
| `bun run lint`  | Run ESLint                 |

## Deploying

The site is fully static. Deploy it to any Next.js host (for example Vercel) and set the two environment variables above in the host's settings. They are read at build time, so changing them requires a redeploy.
