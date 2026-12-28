# D' Flourishing Glamorous LTD — React Website

React + Vite wrapper around the supplied Stitch desktop website and booking design. The original page markup, content, visual assets, typography and layout are retained. A compact icon-only theme switch is integrated into the original site navigation; no extra React navigation bar is added.

## Requirements
- Node.js 18+
- Yarn (recommended) or npm

## Run locally
```bash
yarn
yarn dev
```
Open the local URL printed by Vite.

## Production build
```bash
yarn build
yarn preview
```

## Pages
- `/` — original responsive company website
- `/booking` — original booking and scheduling page

## Theme
Use the moon/sun icon at the far right of the original navigation. The selection is saved in local storage and shared with the embedded design page.

## Customise before launch
The supplied design includes placeholder contact information. Update the company phone/WhatsApp number, email, address and any other business details in:
- `public/design/home/home.html`
- `public/design/booking/booking.html`

Review service coverage, booking submission destination and privacy/terms content before production deployment.
