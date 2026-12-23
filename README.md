# Columbia Cloudworks web

Public site for Columbia Cloudworks LLC. It explains the studio behind EquipQR and points people to the live app at [equipqr.app](https://equipqr.app).

GitHub repo: <https://github.com/Columbia-Cloudworks-LLC/columbiacloudworks-web>

Planned production deployment: Vercel at <https://columbiacloudworks.com>.

## Stack

- Next.js App Router
- TypeScript with `strict` mode
- Tailwind CSS
- `next/font` for Plus Jakarta Sans and JetBrains Mono
- `lucide-react` for icons
- ESLint and Prettier

## Local development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Locally, Next.js defaults to `http://localhost:3000` unless you pass `--port`.

## Quality checks

Lint:

```bash
npm run lint
```

Check formatting:

```bash
npm run format:check
```

Write formatting changes:

```bash
npm run format
```

Production build:

```bash
npm run build
```

## Routes

- `/` home
- `/about`
- `/privacy`
- `/terms`

## Deploy to Vercel

This project deploys to Vercel with zero environment variables for v1.

1. Import the repository into Vercel.
2. Use the default Next.js build settings.
3. Set the production domain to `columbiacloudworks.com`.
4. Point the existing DNS for `columbiacloudworks.com` to Vercel.

No CMS, database, auth, or analytics vendor is required for the initial launch.

## Scope

- Columbia Cloudworks is a one-person product studio.
- EquipQR is the only product represented here.
- This site is for heavy equipment repair, rental, and service shops.
- Product signup and deeper product details live on [equipqr.app](https://equipqr.app).
- Product docs live on [equipqr.info](https://equipqr.info).

## Automated site checks

Run `npm ci` and `npm run verify` with Node 24 and network access. Vercel runs this verification before a build can be deployed. GitHub Actions also checks branch pushes, fork pull requests, manual runs and the default branch every Monday. Check the Site checks logs for affected pages and URLs.

The full npm audit includes development dependencies and fails on any reported severity or audit failure. The checker inspects prerendered Next.js pages and static assets. It checks placeholder patterns, navigation, fragments, image and script paths, and public HTTPS destinations. Confirmed failures such as 404, 410, bad TLS and DNS failures stop the build. Authentication challenges, rate limits, timeouts and temporary server errors produce warnings. A successful HTTP response cannot verify page meaning or third-party functionality. Review warnings manually.

Keep the lockfile committed. Use the normal Git deployment flow so the build checks run.
