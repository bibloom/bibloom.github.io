# Bibloom website

React, TypeScript, Tailwind CSS and Vite. 17 pages, a page for each portfolio project and a 404 page.

## Run it
    npm install
    npm run dev        # local development
    npm run build      # checks types, builds, writes one HTML file per page, sitemap.xml and robots.txt into dist/

Upload `dist/` to any static host. If the host asks, use `404.html` as the not-found page.

**GitHub Pages:** `.github/workflows/deploy.yml` builds and publishes the site each time `main` changes.

**Lovable:** choose "Import project to Lovable", then "Upload code", and upload this ZIP. Lovable reads the code and rebuilds it on its own stack, so compare the result with your preview afterwards. Ask it to keep the page addresses, copy, colours and `src/data` files as they are.

## Before launch
1. `src/data/site.ts`: add `founderName` and any real social profiles.
2. Set `VITE_SITE_URL` to your real domain.
3. Connect the enquiry form (below) and send a test enquiry.
4. Check the budget bands in `src/data/site.ts` and the working practices described in `src/data/services.ts` and `src/data/content.ts`. They should match how you actually work.

## Connect the enquiry form
Until you connect a service, the form checks the answers and then lets the visitor send the finished message by WhatsApp or email. It never claims to have sent anything itself.

**Option A, simplest: enquiries arrive by email.** Create a form with Formspree or Web3Forms using bibloom.co@gmail.com, copy `.env.example` to `.env`, and set `VITE_FORM_ENDPOINT` (Web3Forms also needs `VITE_FORM_ACCESS_KEY`).

**Option B: Supabase.** Run `supabase/migrations/0001_enquiries.sql`, then set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Enquiries are saved to the `enquiries` table. Visitors can add but not read them. Supabase does not email you by itself, so add a notification or check the table.

Rebuild after changing `.env`.

## Edit content
| To change | Edit |
|---|---|
| Name, contact details, social links, budgets | `src/data/site.ts` |
| Service pages and homepage service cards | `src/data/services.ts` |
| Portfolio projects | `src/data/portfolio.ts` |
| FAQs, process, industries | `src/data/content.ts` |
| Page titles and descriptions | `src/lib/seo.ts` |
| Colours and type | top of `src/index.css` |

### Add a project
Save screenshots as WebP in `src/assets/work` (about 1400px wide for desktop, 485 x 990 for phones), then copy an entry in `src/data/portfolio.ts` and change the details. Filters, cards, the project page and the sitemap update themselves. The first four projects appear on the homepage. Add `outcome` only when the client has confirmed it.

### Reviews
Add genuine reviews only, in `src/data/reviews.ts`.
