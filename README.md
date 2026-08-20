# Fitness

A full-stack fitness web platform built with Next.js 15, Prisma, Better Auth, and Tailwind CSS v4.

## Features

- **Public marketing site** — Home, About, FAQ, Privacy, Terms, Contact
- **Authentication** — Register, Login, Forgot/Reset Password (Better Auth + Resend)
- **Exercise Library** — 50+ exercises, searchable & filterable by muscle group, equipment, difficulty
- **6 Health Calculators** — BMI, BMR, TDEE, Daily Calories, Protein, Water — instant results, save to profile
- **Blog** — Seeded articles with pagination
- **User Profile** — Edit personal data, view calculator history, track body measurements
- **Admin CRUD APIs** — Full CRUD for users, exercises, articles, progress records

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Neon PostgreSQL |
| ORM | Prisma 7 |
| Auth | Better Auth |
| Email | Resend |
| Icons | Lucide React |

## Getting Started

### 1. Clone & install

```bash
cd pulsefit-fitness
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Random secret for Better Auth session signing |
| `BETTER_AUTH_URL` | Base URL (default: `http://localhost:3000`) |
| `RESEND_API_KEY` | Resend API key for sending emails |
| `EMAIL_FROM` | Sender email address |

### 3. Set up the database

```bash
# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed the database (50+ exercises, admin user, 6 articles)
npm run db:seed
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Default Admin Account

After seeding:

- **Email:** `admin@pulsefit.com`
- **Password:** `admin123`

## API Documentation

See [docs/api.md](docs/api.md) for full API reference.

## Project Structure

```
pulsefit-fitness/
├── app/                    # Next.js App Router pages
│   ├── (auth)/             # Auth pages (login, register, forgot/reset)
│   ├── api/                # API routes
│   ├── blog/               # Blog listing + detail
│   ├── calculators/        # Calculators hub
│   ├── exercises/          # Exercise library + detail
│   ├── profile/            # User profile
│   └── ...                 # Public pages
├── components/             # React components
│   ├── calculators/        # 6 calculator components + shared layout
│   ├── layout/             # Navbar, Footer
│   └── profile/            # Profile form, history, progress
├── lib/                    # Utilities (auth, prisma, calculators)
├── prisma/                 # Schema + seed
└── docs/                   # API documentation
```

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

The `postinstall` script runs `prisma generate` automatically.

### Environment variables for production

Set all variables from `.env.example` in your hosting platform. Update `BETTER_AUTH_URL` to your production domain.

## License

MIT
