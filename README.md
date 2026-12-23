# Petal & Crumb

[![CI](https://github.com/Smiruthi13/bouquet_website/actions/workflows/ci.yml/badge.svg)](https://github.com/Smiruthi13/bouquet_website/actions/workflows/ci.yml)

Design an illustrated bouquet or a stand of cupcakes, add a personal note, and send it as a link that opens with an animated reveal. No sign-in needed, for you or the person receiving it.

**[Open the live site](https://bouquet-website-ten.vercel.app)**

![Home page](docs/screenshots/home.png)

| Bouquet studio | Cupcake studio | What the recipient sees |
| --- | --- | --- |
| ![Bouquet studio](docs/screenshots/bouquet-studio.png) | ![Cupcake studio](docs/screenshots/cupcake-studio.png) | ![Opened gift on a phone](docs/screenshots/gift-reveal.png) |

## Features

- **Bouquet studio:** up to 12 stems from 14 flowers, with foliage, wrapping, ribbon and a note card.
- **Cupcake studio:** stands of 1, 3, 6 or 12. Each cupcake has its own sponge, frosting and up to 4 toppings, which align themselves and can be dragged.
- **Occasion templates:** birthdays, anniversaries, Diwali and more, with matching flowers and a starter note.
- **Sharing:** copy the link, send it on WhatsApp, or scan a QR code.
- **Optional passcode and reveal date.**

## How sharing works

There is no backend. The gift is compressed into the part of the link after `#`, which browsers do not send to the web server. The recipient's browser unpacks it and draws the gift.

```
/gift/open#g1.<compressed gift>.e     open gift
/gift/open#p1.<encrypted gift>.e      passcode-protected gift
```

Good to know:

- Anyone with the full link can open the gift, and a link cannot be edited or withdrawn once sent.
- A passcode encrypts the gift with AES-GCM, but a short PIN can still be guessed.
- A reveal date is only enforced by the page. Treat it as a surprise, not as security.
- Links made on `localhost` only open on that computer.

The code is in [`src/lib/giftLink.js`](src/lib/giftLink.js).

## Run it locally

Requires Node.js 22 or newer.

```bash
git clone https://github.com/Smiruthi13/bouquet_website.git
cd bouquet_website
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local site |
| `npm test` | Run the tests |
| `npm run lint` | Check the code with Oxlint |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |

`VITE_PUBLIC_SITE_URL` is optional. Set it to use a fixed address in share links, as shown in [`.env.example`](.env.example).

## Project structure

```
src/
  features/      Pages: landing, bouquet, dessert, gift-reveal
  components/    Navigation, shared UI, and the SVG flower and cupcake artwork
  config/        Flowers, toppings, wrapping, papers and occasions
  lib/           Gift links, drafts, router, QR code
  __tests__/     Vitest tests
```

To add a flower, topping or occasion, start with the matching file in `src/config/`. New flowers and toppings also need artwork in `src/components/studio/`.

## Built with

React 19, Vite, Framer Motion, GSAP, fflate and Vitest. Hosted on Vercel, which deploys every push to `main`.
