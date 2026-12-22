# ARKNOVA

Company website for **ARKNOVA**, a cloud infrastructure startup that offers secure, reliable, and scalable infrastructure for growing teams. Built as a four-person academic project at Universitas Brawijaya (September to November 2026).

**Live:** [arknovacloud.vercel.app](https://arknovacloud.vercel.app)

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, infrastructure challenges, how ARKNOVA works, technology stack, FAQ |
| `/about` | Company story, why ARKNOVA, team |
| `/products` | Product capabilities and workflow |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static pages)
- React 19 and TypeScript
- Tailwind CSS v4 with custom CSS animations
- Deployed on Vercel

## Team

| Name | Role |
| --- | --- |
| Muhammad Haidar Abiyyah Yahya | Technology Lead |
| Fathir Rachman Wicaksono | Product Lead |
| Dhiya Alannafs | Operations Lead |
| Muhammad Faiz | Business Lead |

## My role

I designed and built this website end to end, from UI/UX design to the frontend code, with design ideas from Fathir. I also handled most of the project's technical work, while the other three members focused on the business side.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Build for production with `npm run build`.

## Project structure

```
app/          routes (/, /about, /products) and global styles
components/   page sections, one file per section
public/       images, team photos, and tech stack icons
```
