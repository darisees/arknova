# ARKNOVA

Company website for **ARKNOVA**, a cloud infrastructure startup that offers secure, reliable, and scalable infrastructure for growing teams. It started as a four-person course project at Universitas Brawijaya (September to November 2026).

**Live:** [arknovacloud.vercel.app](https://arknovacloud.vercel.app)

![ARKNOVA home page](docs/screenshots/home.png)

![ARKNOVA products page](docs/screenshots/products.png)

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, infrastructure challenges, how ARKNOVA works, technology stack, FAQ |
| `/about` | Company story, why ARKNOVA, team |
| `/products` | Product capabilities and workflow |
| `/contact` | WhatsApp and Instagram contact |

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static pages)
- React 19 and TypeScript
- Tailwind CSS v4 with custom CSS animations
- Deployed on Vercel

## Team

| Name | Role |
| --- | --- |
| Muhammad Haidar Abiyyah Yahya | Technology Lead |
| Fathir Rachman Wicaksono ([@Tyraurus](https://github.com/Tyraurus)) | Product Lead |
| Dhiya Alannafs | Operations Lead |
| Muhammad Faiz | Business Lead |

## My role

I designed and built this website end to end, from UI/UX design to the frontend code, with design ideas from [Fathir](https://github.com/Tyraurus). I also handled most of the project's technical work, while the other three members focused on the business side.

## Credits

- **Logo** (`public/logo.png`): designed by Fathir Rachman Wicaksono ([@Tyraurus](https://github.com/Tyraurus)).
- **UI/UX ideas** for the website: Fathir Rachman Wicaksono.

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
