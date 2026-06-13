# Deployment Guide — NextGen Tuition Classes

This guide covers deploying the NextGen Tuition Classes website to production.

## Pre-Deployment Checklist

- [ ] Update `.env` with production values
- [ ] Set a strong `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`
- [ ] Configure SMTP for admission email notifications
- [ ] Update `NEXT_PUBLIC_WHATSAPP_NUMBER` with real WhatsApp number
- [ ] Update `NEXT_PUBLIC_ADDRESS` and `NEXT_PUBLIC_GOOGLE_MAPS_EMBED` with actual location
- [ ] Replace placeholder teacher/contact details in About page if needed
- [ ] Test admission form submission end-to-end

---

## Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NextGen Tuition Classes website"
   git remote add origin https://github.com/your-username/nextgen-tuition.git
   git push -u origin main
   ```

2. **Import on Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in
   - Click "Add New Project" and import your GitHub repository
   - Framework preset: **Next.js**

3. **Configure Environment Variables**
   Add all variables from `.env.example` in the Vercel dashboard under **Settings → Environment Variables**.

4. **Database Note for Vercel**
   SQLite file-based databases do **not** persist on Vercel serverless functions. For production on Vercel, switch to a hosted database:

   **Recommended: Turso (SQLite-compatible, free tier)**
   ```bash
   # Install Turso CLI, create a database, then update prisma schema:
   # datasource db { provider = "sqlite" }
   # DATABASE_URL="libsql://your-db.turso.io?authToken=..."
   ```

   **Alternative: PostgreSQL (Neon, Supabase)**
   - Change `provider` in `prisma/schema.prisma` to `postgresql`
   - Update `DATABASE_URL` to your Postgres connection string
   - Run `npx prisma migrate deploy`

5. **Deploy**
   - Click Deploy. Vercel runs `npm run build` automatically.
   - Your site will be live at `https://your-project.vercel.app`

6. **Custom Domain (Optional)**
   - In Vercel → Settings → Domains, add your custom domain (e.g., `nextgentuition.com`)
   - Update DNS records as instructed by Vercel

---

## Option 2: VPS / Dedicated Server (DigitalOcean, AWS EC2, etc.)

Best for full control and SQLite support.

### Steps

1. **Provision a server** (Ubuntu 22.04 recommended, 1 GB RAM minimum)

2. **Install Node.js 20**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone and build**
   ```bash
   git clone https://github.com/your-username/nextgen-tuition.git
   cd nextgen-tuition
   npm install
   cp .env.example .env
   # Edit .env with production values
   nano .env
   npm run db:migrate
   npm run build
   ```

4. **Run with PM2**
   ```bash
   sudo npm install -g pm2
   pm2 start npm --name "nextgen-tuition" -- start
   pm2 save
   pm2 startup
   ```

5. **Nginx reverse proxy**
   ```nginx
   server {
       listen 80;
       server_name nextgentuition.com www.nextgentuition.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **SSL with Certbot**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d nextgentuition.com -d www.nextgentuition.com
   ```

---

## Option 3: Docker

Create a `Dockerfile` in the project root:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/src/generated ./src/generated
EXPOSE 3000
CMD ["node", "server.js"]
```

Add to `next.config.ts`:
```typescript
const nextConfig = {
  output: 'standalone',
};
```

Build and run:
```bash
docker build -t nextgen-tuition .
docker run -p 3000:3000 --env-file .env nextgen-tuition
```

---

## SMTP Setup (Gmail Example)

For Gmail, use an [App Password](https://myaccount.google.com/apppasswords):

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-char-app-password
ADMIN_EMAIL=your-email@gmail.com
```

---

## Google Maps Embed

1. Go to [Google Maps](https://maps.google.com)
2. Search for your tuition center address
3. Click **Share → Embed a map**
4. Copy the `src` URL from the iframe code
5. Set it as `NEXT_PUBLIC_GOOGLE_MAPS_EMBED` in your environment

---

## WhatsApp Number Format

Use the number with country code, **without** the `+` sign:

```
# India example: +91 98765 43210
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```

---

## Post-Deployment

1. Visit your live site and test all pages
2. Submit a test admission form
3. Log in to `/admin` and verify the inquiry appears
4. Test Excel export from the admin panel
5. Click the WhatsApp button to confirm it opens correctly
6. Share the website link with parents and students!

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Admission emails not sending | Verify SMTP credentials; check spam folder |
| Admin login fails | Confirm `ADMIN_PASSWORD` in env matches what you're entering |
| Database errors on Vercel | Switch from SQLite to Turso or PostgreSQL |
| Maps not loading | Ensure embed URL is correct and publicly accessible |
| Build fails | Run `npx prisma generate` before `npm run build` |
