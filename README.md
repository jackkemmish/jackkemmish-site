# jackkemmish.co.uk

Source for [jackkemmish.co.uk](https://jackkemmish.co.uk). A standard Next.js App Router project, built with [vinext](https://github.com/cloudflare/vinext) and hosted on Cloudflare Workers.

## Commands

Requires [Bun](https://bun.sh) and Node.js 22 or later. Run `bun install` first.

| Command                 | Purpose                                      |
| ----------------------- | -------------------------------------------- |
| `bun run dev`           | Next.js dev server                           |
| `bun run build`         | Next.js build, including type checking       |
| `bun run lint`          | ESLint                                       |
| `bun run format`        | Format with Biome                            |
| `bun run format:check`  | Check formatting without changing files      |
| `bun run dev:vinext`    | vinext dev server, using the Workers runtime |
| `bun run build:vinext`  | Build the Worker                             |
| `bun run start:vinext`  | Preview the built Worker                     |
| `bun run deploy:vinext` | Build and deploy to Cloudflare               |

The deployed site is the vinext build, so check changes there as well as in Next.js. Run the two builds one at a time: both write generated types to `.next/types`.

vinext does not self-host fonts from `next/font/google`, so the font is bundled through `@font-face` in `src/app/globals.css`.

## Launch

1. In `src/app/layout.tsx`, remove `robots: { index: false }`.
2. In `cloudflare.config.ts`, add `domains: ["jackkemmish.co.uk", "www.jackkemmish.co.uk"]` to the Worker. `next.config.ts` redirects `www` to the main domain.
3. Run `bun run deploy:vinext`.

## Font licence

Schibsted Grotesk is used under the [SIL Open Font License](src/app/fonts/OFL.txt).
