# Polished Gaze by Abhinaya

A frontend-only service website built with Vite, React 19, TypeScript, Tailwind CSS, React Router and MDX.

## Features

- Responsive premium nail-art studio website
- Home, Gallery, Services, Shop, Product Detail, Blog, Blog Post, About and Contact pages
- Local product data in `src/lib/products.ts`
- MDX blog content in `src/content/blog/`
- WhatsApp click-to-chat CTAs throughout the site
- Google Form booking placeholder on Contact
- Netlify SPA redirect
- No backend, database, authentication or payment gateway

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Before launch

1. Replace the placeholder WhatsApp number in `src/lib/whatsapp.ts`.
2. Replace the Google Form URL in `src/pages/Contact.tsx`.
3. Replace placeholder gallery/product images with real assets.
4. Update Instagram, phone and location links in `src/components/Footer.tsx`.
5. Confirm service and product prices in `src/lib/products.ts`.
