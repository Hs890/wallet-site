# Easy Life Leather

Wallet catalog website. Orders are sent to WhatsApp; the site keeps no order records.

## Run (two terminals)

    bun install
    bunx convex dev     # backend, keep it running
    bun run dev         # website: http://localhost:5173  (admin: /admin)

Empty database? Add sample products once: `bunx convex run seed:run`

## Settings in the Convex dashboard (Environment Variables)

    ADMIN_EMAIL              the only account that can change the shop

Then create the admin account once, with the same email (password: 10+ characters):

    bunx convex run auth:signUpWithUsernamePassword '{"username":"EMAIL","password":"PASSWORD"}'

Add `--prod` for the live site. To change the admin later: set ADMIN_EMAIL to a new
email and run the command again with it. The old account then loses admin access.
There is no "forgot password", so keep the password safe.

Uploaded photos are kept in Convex file storage (free plan: 1 GB, and 1 GB of data a month).

## Folders

    src/pages/              one file per page (admin/ = admin panel)
    src/components/common/  reusable pieces (ProductCard, Field, Section ...)
    src/components/layout/  header, footer, layouts
    src/components/ui/      shadcn components
    src/store/              cart and catalog (all data)
    convex/                 backend: database, admin rules, login, photo upload
    src/data/               site links, page text, sample products
    src/theme.css           colors, font, corners, headings: change the look here

## Go live (Cloudflare Pages)

1. Build command `bunx convex deploy --cmd 'bun run build'`, output folder `dist`.
2. Add `CONVEX_DEPLOY_KEY` (Convex dashboard, Production) in Cloudflare.
3. Add ADMIN_EMAIL to the Production deployment too.

Before launch: replace the sample reviews (`src/data/reviews.ts`) and add your photos (see `public/images/README.txt`).

WhatsApp texts (chat welcome and order message) are in `src/data/messages.ts`.
