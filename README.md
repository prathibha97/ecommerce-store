# Commerce Storefront

Multi-store ecommerce storefront built with Next.js, TypeScript, Tailwind CSS and
Zustand. Customers can browse a store's catalog, keep a persistent cart for each
store, and continue to Stripe checkout through the companion admin API.

[Live storefront](https://ecommerce-store-three-plum.vercel.app) ·
[Admin & API repository](https://github.com/prathibha97/ecommerce-admin) ·
[Author's portfolio](https://prathibha-portfolio.vercel.app)

## Highlights

- One Next.js deployment serves every store in the commerce admin database.
- Stable `/stores/<slug>` links and dynamic store discovery.
- Store-specific product, category and cart routes.
- Persistent carts with totals, item removal and checkout isolated by store.
- New stores become available without redeploying the storefront.

## Stack

Next.js 13 App Router, React 18, TypeScript, Tailwind CSS, Zustand, Axios,
Headless UI and Radix UI. The companion admin owns the database and Stripe
integration; this repository consumes its public store APIs.

## Setup

Use Node.js 24 and `npm ci`. Set `NEXT_PUBLIC_API_URL` to the default store’s
admin API URL, for example `https://admin.example.com/api/<storeId>`. The same
admin origin supplies the dynamic store directory. Keep this environment value
for compatibility with the original homepage, product, category and cart links.

```sh
npm run dev
npm run build
npm test
```

## Store URLs

`/stores/<slug>` loads a store by its database slug. Each store has its own
category, product and cart routes under that prefix. The store switcher is
loaded from the admin API on each request; there is no hard-coded store list.
The default homepage still opens the store from `NEXT_PUBLIC_API_URL`.

Creating a store in the admin automatically creates its slug and storefront
URL. Find the shareable link in that store’s Settings page. No redeployment
is needed. A new store starts with an empty catalog; add products and mark
them featured to populate its homepage. The earliest billboard is used as
the homepage banner; category pages use their category’s billboard.

Carts persist across visits but counts, totals, removal and checkout are scoped
to the selected store. Switching stores does not clear another store’s cart.
The API validates product ownership and checkout returns to the same store.

`npm test` covers cart isolation and clearing one store without clearing another.
