# Turning This Into a Real Store With Your Own Products

This project is a working front-end foundation. Here's exactly what to change to make it yours, in the order that matters most.

## 1. Add your real products

Open `src/App.jsx` and find the `PRODUCTS` array near the top (search for `const PRODUCTS = [`). Each product is one object:

```js
{
  id: "grace-cardigan",        // unique, no spaces — used internally
  name: "The Grace Cardigan",  // shown to customers
  price: 88,                   // number, no $ sign
  cat: "apparel",              // "apparel" | "accessories" | "faith" — controls shop filters
  catLabel: "Apparel",         // display label for the category
  tone: "sand",                // fallback color while you have no photo yet
  image: "/images/grace-cardigan.jpg",       // your real photo (optional but recommended)
  altImage: "/images/grace-cardigan-alt.jpg",// second photo shown on hover (optional)
  gallery: ["/images/cardigan-1.jpg", "/images/cardigan-2.jpg"], // product page photos (optional)
  tag: "Best Seller",          // optional badge — omit if not needed
  swatches: ["#E8DDCF", "#362F27"], // optional color dots shown on the card
}
```

Delete the sample products and add one object per real product you sell. Add as many as you like — the shop page, homepage sections, and filters all read from this one array automatically.

## 2. Add your product photos

1. Create a folder called `public/images/` in the project.
2. Drop your product photos in there (e.g. `grace-cardigan.jpg`).
3. Reference them in `PRODUCTS` as `/images/your-file-name.jpg` (as shown above).

Any product without an `image` field will keep showing the soft placeholder color block — so you can add products gradually and fill in photos as you get them.

The same trick works for the hero, category, banner, and lifestyle images throughout the site — search `App.jsx` for `<Linen tone=` and add an `image="/images/your-photo.jpg"` prop to any of them once you have a real photo for that spot.

## 3. Update the brand content

Everything else is plain text inside the page components in `src/App.jsx` — search for the section you want to change:

- **`function HomePage`** — hero headline, category names, "Our Story" blurb, testimonials, Instagram handle
- **`function AboutPage`** — founder story, mission/vision/values, timeline
- **`function ContactPage`** — email address, Instagram handle, hours
- **`FAQ_GROUPS`** (near the bottom) — all FAQ questions and answers
- **Header/Footer** — search for `"Virtue"` to find and update the brand name and tagline everywhere it appears (logo, page titles, footer)

## 4. Connect real checkout and payments

Right now "Add to Bag" adds items to an in-page list — there's no real payment processing yet. The simplest ways to add it, roughly easiest first:

- **Stripe Checkout / Stripe Payment Links** — fastest to set up, minimal code, good for getting live quickly.
- **Shopify (headless)** — if you want inventory management, order emails, tax/shipping calculation, and a real admin dashboard, connect this front end to a Shopify backend via their Storefront API. This is more setup but much more complete for running an actual store.
- **Snipcart / Foxy.io** — cart-and-checkout add-ons designed to drop into an existing custom site like this one.

Any of these are a distinct follow-up build — happy to help wire one in once you tell me which direction you'd rather go.

## 5. Deploy it

Once your products and photos are in, follow `README.md` in this same folder: `npm install`, `npm run build`, then deploy the `dist/` folder to Vercel, Netlify, or any static host.

## Quick checklist

- [ ] Replace sample products in `PRODUCTS` with your real ones
- [ ] Add product photos to `public/images/` and reference them
- [ ] Swap hero/lifestyle placeholder images for real photography
- [ ] Update brand name, story, and contact details
- [ ] Decide on and connect a checkout/payment provider
- [ ] Deploy and connect your domain
