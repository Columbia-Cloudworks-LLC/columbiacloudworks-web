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
