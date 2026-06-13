# NextGen Tuition Classes

A modern, mobile-first website for **NextGen Tuition Classes** — a local evening tuition center for Class 10, 1st PUC, and 2nd PUC students.

Built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Public website** — Home, About, Courses, Admission, and Contact pages
- **Dark mode design** — Navy background with sky blue and purple accents
- **Mobile-first** — Fully responsive across all devices
- **Admission form** — Validated form with database storage and email notifications
- **WhatsApp integration** — Floating button and CTA links on every page
- **Google Maps** — Embedded location map on the Contact page
- **Testimonials & FAQ** — Social proof and common parent questions
- **Admin panel** — View, delete, and export admission inquiries to Excel
- **SEO optimized** — Meta tags, Open Graph, and semantic HTML

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Database | SQLite via Prisma |
| Email | Nodemailer (SMTP) |
| Export | SheetJS (xlsx) |

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone or navigate to the project
cd tutions

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your actual values (phone, email, SMTP, etc.)

# Run database migration
npm run db:migrate

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Panel

- URL: [http://localhost:3000/admin](http://localhost:3000/admin)
- Default password: set via `ADMIN_PASSWORD` in `.env`

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | SQLite database path (default: `file:./dev.db`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number with country code (no +) |
| `NEXT_PUBLIC_PHONE_NUMBER` | Display phone number |
| `NEXT_PUBLIC_EMAIL` | Contact email |
| `NEXT_PUBLIC_ADDRESS` | Tuition center address |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED` | Google Maps iframe embed URL |
| `ADMIN_PASSWORD` | Admin panel login password |
| `ADMIN_SESSION_SECRET` | Random secret for session signing |
| `SMTP_HOST` | SMTP server host |
| `SMTP_PORT` | SMTP port (587 for TLS) |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password or app password |
| `ADMIN_EMAIL` | Email to receive admission notifications |

## Project Structure

```
src/
├── app/
│   ├── (site)/          # Public pages with header/footer
│   │   ├── page.tsx     # Home
│   │   ├── about/
│   │   ├── courses/
│   │   ├── admission/
│   │   └── contact/
│   ├── admin/           # Admin panel (no public chrome)
│   └── api/             # Backend API routes
├── components/
│   ├── layout/          # Header, Footer, WhatsApp
│   ├── home/            # Hero, FAQ, Testimonials
│   ├── courses/         # Course cards grid
│   ├── admission/       # Admission form
│   └── ui/              # Reusable UI components
├── lib/
│   ├── constants.ts     # Site config, courses, FAQs
│   ├── prisma.ts        # Database client
│   ├── email.ts         # Email notifications
│   ├── auth.ts          # Admin session management
│   └── validation.ts    # Form validation
└── generated/
    └── prisma/          # Generated Prisma client
prisma/
├── schema.prisma        # Database schema
└── migrations/          # Migration history
```

## Course Fees

| Class | Subjects | Fee |
|-------|----------|-----|
| Class 10 | Physics, Chemistry, Maths, CS, English, Hindi | ₹2,000/subject/month |
| 1st PUC | Physics, Chemistry, Maths, CS | ₹3,000/subject/month |
| 2nd PUC | Physics, Chemistry, Maths, CS | ₹3,000/subject/month |

**Timings:** 4:00 PM – 7:00 PM

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for Vercel, VPS, and other platforms.

## License

Private — for NextGen Tuition Classes use only.
