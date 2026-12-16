# SJSFI Website _(sjsfi-website / sjsfi-website-v2)_

The public website for Saint Joseph School of Fairview, built with Next.js.

The site shares school information, programs, announcements, news, and career opportunities with the SJSFI community. It uses PostgreSQL for school data and includes a Gemini-powered virtual assistant.

## Table of Contents

- [Background](#background)
- [Install](#install)
- [Usage](#usage)
- [Configuration](#configuration)
- [Features](#features)
- [Deployment](#deployment)
- [Releases](#releases)
- [Contributing](#contributing)
- [License](#license)

## Background

This repository contains the public-facing website for Saint Joseph School of Fairview, Inc. It is built with the Next.js App Router and React, styled with Tailwind CSS, and uses Prisma with PostgreSQL for data-backed features.

## Install

### Requirements

- Node.js 20.19 or newer
- npm
- A PostgreSQL database

Clone the repository and move into its directory:

```bash
git clone https://github.com/dnsxmrs/sjsfi-website.git
cd sjsfi-website
```

Create a `.env` file in the project root before installing dependencies. At minimum, set `DATABASE_URL` to a PostgreSQL connection string; Prisma Client is generated during installation.

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
NEXT_PUBLIC_GEMINI_API_KEY="your-gemini-api-key"
GEMINI_MODEL="gemini-3.5-flash-lite"
GEMINI_EMBEDDING_MODEL="gemini-embedding-001"
CHATBOT_ENABLED="false"
```

Install dependencies:

```bash
npm ci
```

For a new local development database, apply the Prisma schema:

```bash
npx prisma db push
```

Only run `db push` against a database you intend to use for development. The repository does not currently include seed data.

## Usage

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run a production server locally:

```bash
npm run build
npm start
```

## Configuration

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection used by Prisma and data-backed pages. |
| `CHATBOT_ENABLED` | Optional | Set to `true` to render the chatbot and allow its server action. Unset or `false` disables both. Keep disabled until an appropriate provider is selected for this school audience. |
| `NEXT_PUBLIC_GEMINI_API_KEY` | Only if chatbot is enabled | Gemini API key used by the legacy virtual assistant integration. Despite the `NEXT_PUBLIC_` prefix, keep this value private and use it only in server-side code. |
| `GEMINI_MODEL` | Only if chatbot is enabled | Gemini model name used by the legacy virtual assistant integration. |
| `GEMINI_EMBEDDING_MODEL` | Only if chatbot is enabled | Gemini embedding model used for vector similarity search. |

Keep credentials in local environment files or your hosting provider’s environment settings. Do not commit `.env` files or real API keys.

## Features

- School information, programs, privacy notices, and career pages.
- Homepage carousel, announcements, and latest news.
- PostgreSQL-backed school content and page-visit tracking.
- Gemini-powered school virtual assistant.
- Database health endpoint at `/api/up`.

## Deployment

The project can be deployed to Vercel or another host that supports Next.js. Configure `DATABASE_URL` in the deployment environment. The chatbot is disabled unless `CHATBOT_ENABLED=true`; keep it disabled until the provider and data-handling arrangements have been reviewed for the school audience. If it is later enabled, the corresponding AI credentials and model names must also be configured.

The `vercel-build` script generates Prisma Client and builds the Next.js application. Ensure the configured database is reachable by the deployed application.

## Releases

Release Please runs on `master` and manages versions from Conventional Commits merged into that branch. Use `feature-1` for development and merge completed changes into `master` to prepare a release:

- `fix: ...` and `perf: ...` create patch releases.
- `feat: ...` creates a minor release.
- A breaking change creates a major release. Mark it with `!` (for example, `feat!: ...`) or add a `BREAKING CHANGE:` footer.
- Other commit types, such as `docs:` and `chore:`, do not trigger a release unless they include a breaking change.

Release Please opens or updates a release pull request against `master` with the version and changelog. Merging that release pull request creates the GitHub release and version tag. The website is not published to npm. GitHub Actions must be allowed to create pull requests in the repository settings.

## Contributing

Questions and bug reports can be submitted through the [GitHub issue tracker](https://github.com/dnsxmrs/sjsfi-website/issues). Pull requests are welcome; keep changes focused, describe their user-facing impact, and follow the existing code style. Use Conventional Commits for commit messages so automated releases work correctly. Never include credentials or other secrets in a commit.

## License

This repository is currently **UNLICENSED**; it does not include a license file or grant permission to reuse or redistribute its contents. Copyright remains with the respective rights holders. Contact the repository maintainer for permission.
