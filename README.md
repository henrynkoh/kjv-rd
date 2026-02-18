# Rightly Dividing the Word of Truth

A Next.js app that presents Bible verses aligned with **2 Timothy 2:15** (KJV):

> Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.

**KJV only** · **흠정역 한글성경전서** · Tables by category · No other sources

---

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Documentation

| Doc | Description |
|-----|--------------|
| [**QUICKSTART**](QUICKSTART.md) | Get running in under a minute |
| [**TUTORIAL**](TUTORIAL.md) | Step-by-step from install to first edit |
| [**MANUAL**](MANUAL.md) | Full user manual (features, editing, scripts, troubleshooting) |

---

## Sources

- **English:** King James Version (KJV) only — no other English sources.
- **Korean:** 흠정역 한글성경전서 (Korean Revised Version). Verify or replace the Korean text in `src/data/verses.ts` against your print copy if needed.

## Features

- **95+ verses** aligned with 2 Timothy 2:15, no duplicates.
- **11 categories** (The Charge, The Word of Truth, Treasuring the Word, Meditation, Learning, Not Ashamed, Lamp & Light, Searching & Receiving, Living by the Word, Sword / Read & Keep, Psalm 119).
- **Table layout:** Reference | KJV | 흠정역 한글성경전서.
- Styling in the spirit of traditional Bible typography (serif, clear hierarchy).

## Edit verses

Edit **`src/data/verses.ts`** to add verses, change categories, or update Korean text from 흠정역 한글성경전서.

## GitHub link (landing page)

The bottom-right button links to GitHub. Set your repo URL in **`src/config/site.ts`** (`githubUrl`).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |

## Marketing copy

Ready-to-use text for **Facebook**, **Instagram**, **Threads**, **Blogger**, **Naver Blog**, **Tistory**, **WordPress**, **newsletter**, and **email** is in the **[marketing/](marketing/)** folder. Replace `[YOUR_URL]` with your live app URL.
