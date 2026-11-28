# Sawariya Home Decor – Website

Website for **sawariyahomedecor.in**. It has a public site, an enquiry form that saves to MongoDB, and a password-protected admin page for managing enquiries.

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Database:** MongoDB Atlas (free M0 cluster)
- **Hosting:** Vercel (free Hobby plan)
- **Domain:** GoDaddy, pointed at Vercel

---

## Project structure

```
app/
  page.tsx               Home page (all sections)
  layout.tsx             Fonts, SEO metadata
  globals.css            Website styles
  api/enquiries/route.ts POST endpoint – saves form submissions to MongoDB
  admin/                 /admin – login, enquiry list, status, delete
  admin/export/route.ts  /admin/export – download all enquiries as CSV
  robots.ts, sitemap.ts  SEO
components/              Header, HeroSlider, Projects, ContactForm, Footer …
lib/
  site.ts                ← EDIT THIS: phone, address, services, projects
  mongodb.ts             Database connection (reused across requests)
  enquiries.ts           Validation + database queries
  auth.ts                Admin login (signed, http-only cookie)
public/images/           All photos
```

### Changing content
- **Phone, WhatsApp, address, hours, social links:** `lib/site.ts`, in the `SITE` object.
- **Services and portfolio:** the `SERVICES` and `PROJECTS` arrays in `lib/site.ts`.
- **Photos:** put them in `public/images/`, then use the file name in `lib/site.ts`.

Push to GitHub and Vercel redeploys the site automatically.

---

## 1. Run locally

```bash
npm install
cp .env.example .env.local    # then fill in the values (see below)
npm run dev                   # http://localhost:3000   admin: http://localhost:3000/admin
```

## 2. Create the free database (MongoDB Atlas)

1. Sign up at https://www.mongodb.com/cloud/atlas/register.
2. **Create a cluster** and choose **M0 Free**, provider AWS, region **Mumbai (ap-south-1)**.
3. **Database Access → Add New Database User.** Enter a username and an auto-generated password, and save both.
4. **Network Access → Add IP Address → Allow access from anywhere (`0.0.0.0/0`).**
   Vercel's servers don't have fixed IPs, so this is required. The database is still protected by the username and password.
5. **Connect → Drivers.** Copy the connection string, which looks like
   `mongodb+srv://USER:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`.
   Replace `<password>` with the real password.

The `enquiries` collection and its indexes are created automatically the first time someone submits the form.

## 3. Environment variables

| Name | Value |
|---|---|
| `MONGODB_URI` | Connection string from step 2 |
| `MONGODB_DB` | `sawariya` (optional) |
| `ADMIN_PASSWORD` | Password for `/admin`. Use something long and unique. |
| `SESSION_SECRET` | Random string. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |

## 4. Deploy on Vercel (free)

1. Sign in at https://vercel.com with the **GitHub account that owns this repo**.
2. **Add New → Project.** Import `sawariyahomedecor`. The framework is detected as Next.js automatically.
3. Before clicking Deploy, open **Environment Variables** and add all four values from step 3.
4. Click **Deploy**. Your site is live at `https://<project>.vercel.app`.
5. Test it: submit the form, then open `/admin` and log in. The enquiry should appear in the list.

## 5. Connect the domain (GoDaddy → Vercel)

1. In Vercel, go to **Project → Settings → Domains**. Add `www.sawariyahomedecor.in` (main address, connected to Production), and add `sawariyahomedecor.in` as a **308 redirect** to `www.sawariyahomedecor.in`. The canonical URL is set in `lib/site.ts` (`SITE.url`).
2. In GoDaddy, go to **Domain → DNS**. Delete any existing **A** record for `@` (for example "Parked"), then add the records Vercel shows. They are usually:

   | Type | Name | Value |
   |---|---|---|
   | A | @ | `76.76.21.21` |
   | CNAME | www | `cname.vercel-dns.com` |

   If Vercel shows different values, use those.
3. Wait from a few minutes up to a few hours. Vercel issues the HTTPS certificate automatically.
4. Turn on **auto-renew** for the domain in GoDaddy.

---

## Admin page

Go to `https://sawariyahomedecor.in/admin` and log in with `ADMIN_PASSWORD`.

- See every enquiry, newest first, with one-tap **Call** and **WhatsApp** links.
- Set a status: New → Contacted → Site Visit Booked → Converted / Closed.
- Filter by status, search by name, phone or area, and delete spam.
- **Download CSV** opens in Excel or Google Sheets.

To change the admin password, update `ADMIN_PASSWORD` in Vercel and redeploy. To log everyone out, change `SESSION_SECRET`.

## Free-tier limits (more than enough for a local business)

- **Vercel Hobby:** for personal and non-commercial projects. If the business grows, Vercel Pro costs $20/month. Alternatives with free tiers are Netlify and Render, and the code works on any Node.js host (`npm run build && npm start`).
- **MongoDB Atlas M0:** 512 MB storage, which is roughly hundreds of thousands of enquiries.

## Security notes

- The admin session is an HMAC-signed, http-only cookie. Every admin action checks it on the server.
- The form has server-side validation, a hidden honeypot field against bots, and duplicate-submit protection.
- `/admin` and `/api` are excluded from search engines.
- Never commit `.env.local`. It is already listed in `.gitignore`.
