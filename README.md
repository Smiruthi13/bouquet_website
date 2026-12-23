# Petal & Crumb

Design a digital bouquet or a stand of cupcakes, add a note, and share it as a link that opens with an animated reveal.

```bash
npm install
npm run dev     # local site
npm test        # tests
npm run build   # production build in dist/
```

## How sharing works

There is no backend and no sign-in. The whole gift is compressed into the part of the link after `#`
(see `src/lib/giftLink.js`), so anyone with the full link can open it on any device.

- A passcode encrypts the gift (AES-GCM). Short PINs can still be guessed.
- A scheduled reveal is only enforced by the page, so treat it as a surprise, not as security.
- Links made on `localhost` only open on that computer. Create gifts on the live site to share them.
