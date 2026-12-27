# AJIO Clone

A front-end clone of the AJIO e-commerce storefront, built with Next.js and Tailwind CSS. It recreates the AJIO home page experience — carousels, poster sections, product grids, wishlist, and login/register flows.

## Tech Stack

- Next.js 13 (Pages Router)
- React 18
- Tailwind CSS 3
- Redux Toolkit (wishlist state)
- Axios

## Features

- AJIO-style home page with promotional carousels and poster sections
- Product listing page with sidebar filters
- Wishlist powered by Redux, persisted in localStorage
- Login and register pages connected to a separate backend API

## Backend

This repository contains the front end only. Login, register and product data come from a separately deployed backend API. The base URL can be configured with an environment variable:

```env
NEXT_PUBLIC_API_BASE_URL=https://backend-liard-eight.vercel.app
```

When the variable is not set, the app falls back to that deployed backend. Copy `.env.example` to `.env.local` to point the app at your own backend. No secrets are needed in this repo; any database or JWT secrets belong to the backend service, not the front end.

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
