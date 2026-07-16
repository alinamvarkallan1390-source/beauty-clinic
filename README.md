# کلینیک زیبایی نیک‌آیین

وب‌سایت حرفه‌ای و لوکس برای پزشک متخصص زیبایی — ساخته‌شده با **Next.js 16 + TypeScript + Tailwind CSS + Framer Motion**.

## امکانات

- صفحه اصلی لوکس با Hero، خدمات، درباره پزشک، گالری، مقالات و CTA
- صفحات اختصاصی خدمات (بوتاکس، فیلر، هایفو، لیزر و ...)
- گالری با Lightbox، فیلتر و Lazy Loading
- سیستم بلاگ کامل (جستجو، تگ، pagination، اشتراک‌گذاری)
- نوبت‌دهی آنلاین
- فرم تماس + نقشه + شبکه‌های اجتماعی
- پنل مدیریت اختصاصی (داشبورد، نوبت، پیام، مقالات، خدمات، گالری، کاربران، تنظیمات)
- Dark / Light Mode
- سئو کامل: Meta، OG، Twitter، robots، sitemap، JSON-LD
- امنیت: JWT، bcrypt، validation (Zod)، rate limit، httpOnly cookie

## شروع سریع

```bash
npm install
npm run dev
```

سایت: [http://localhost:3000](http://localhost:3000)

### ورود ادمین

- آدرس: `/admin/login`
- ایمیل: `admin@beautyclinic.ir`
- رمز: `Admin@123`

## استقرار

### Vercel

1. ریپازیتوری را به Vercel متصل کنید
2. متغیرهای محیطی را از `.env.example` تنظیم کنید
3. Deploy

### Render

1. Web Service از این ریپو بسازید
2. Build: `npm install && npm run build`
3. Start: `npm start`
4. Env: `JWT_SECRET`, `NEXT_PUBLIC_SITE_URL`

## ساختار

```
src/
  app/           # صفحات و API Routes
  components/    # UI و بخش‌های صفحه
  data/          # Seed data
  lib/           # auth, db, seo, validators
  types/         # TypeScript types
data/            # JSON persistence (runtime)
```

## تکنولوژی

- Next.js App Router (SSR/SSG)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- next-themes
- jose + bcryptjs
- Zod
- Recharts
- Sonner

## امنیت توکن

**هرگز** توکن GitHub/Render را در چت یا ریپو قرار ندهید. در صورت افشا فوراً revoke کنید.
