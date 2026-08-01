# RevWall Model Store

A polished Next.js storefront for framed 1:32 scale alloy model cars. The site includes a built-in product catalog using the supplied product photos, product detail pages, a local preview cart, and optional Shopify Storefront API integration for production checkout.

## Tech Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- Vercel Analytics
- Optional Shopify Storefront API

## Run Locally

On Windows, double-click `start-local.cmd`. It installs the dependencies the
first time, starts the site, and keeps the server running while you preview it
at `http://localhost:3000`.

Or run the commands manually:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

If port 3000 is already in use, run `npm run dev -- --port 3001` and open
`http://localhost:3001` instead.

## Build

```bash
pnpm build
```

## Shopify Setup

The site works as a polished catalog preview without Shopify credentials. To enable live Shopify products and checkout, copy `.env.example` to `.env.local` and add:

```bash
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_storefront_access_token
```

For Vercel, add the same variables in Project Settings -> Environment Variables.

## Product Photos

Final site assets live in `public/products`. The strongest clean catalog images are used for collection cards, while real-world photos are used for proof, scale, and gallery context.

## Deploy on Vercel

1. Extract the deployment zip into an empty folder, then upload the extracted
   files, including `app`, `public`, and `package.json`, to a new GitHub
   repository. Do not upload the zip itself or place the app inside another
   folder in the repository.
2. In Vercel, choose Add New, then Project, then import that GitHub repository.
3. Leave Root Directory set to `.`. Vercel should identify it as Next.js.
4. Add the Shopify environment variables only when you are ready for live
   products and checkout. The catalog works without them.
5. Click Deploy. The homepage will be available at your Vercel project URL.

If Vercel displays a 404 after importing an older nested repository, open the
project settings, set Root Directory to the folder that contains `package.json`,
then redeploy. The deployment zip included with this project avoids that setup.
