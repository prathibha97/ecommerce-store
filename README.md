# Commerce storefront

One Next.js deployment serves every store in the commerce admin database.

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
