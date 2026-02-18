# Rightly Dividing the Word of Truth — User Manual

## 1. Introduction

This app is a **KJV-only** reference tool that collects Bible verses aligned with **2 Timothy 2:15** and presents them in tables with **흠정역 한글성경전서** (Korean Revised Version) alongside. It is for personal study, teaching, and devotion—no other sources are used beyond the KJV and the designated Korean translation.

### 1.1 Key verse

> Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.  
> — **2 Timothy 2:15 (KJV)**

### 1.2 What the app does

- **Collects** related verses (study, word of truth, approved workman, Scripture as light/life).
- **Displays** them in tables: Reference | KJV | 흠정역 한글성경전서.
- **Organizes** by category (e.g. The Charge, The Word of Truth, Treasuring the Word).
- **Uses** only KJV for English and 흠정역 for Korean.

---

## 2. Getting started

### 2.1 Requirements

- **Node.js** 18+ (LTS recommended)
- **npm** (comes with Node.js)

### 2.2 Install and run

```bash
cd kjv-rd
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

### 2.3 Production build

```bash
npm run build
npm start
```

Serves the app at http://localhost:3000 (or your host’s port).

---

## 3. Using the app

### 3.1 Home page

- **Header:** Title and short description (2 Tim 2:15 theme).
- **Intro block:** The key verse in quotation.
- **Categories:** Each section has:
  - **Title** and short **description**
  - **Table** with columns: **Reference** | **KJV** | **흠정역 한글성경전서**

### 3.2 Categories (overview)

| Category | Purpose |
|----------|--------|
| The Charge: Study & Rightly Divide | 2 Tim 2:14–16, 3:15–17, 1 Tim 4:13, 2 Tim 4:2 |
| The Word of Truth | Scripture as truth (John 17:17, Heb 4:12, Ps 119, etc.) |
| Treasuring & Hiding the Word | Storing and teaching the word (Deut, Ps 119, Prov, Col 3:16) |
| Meditation & Delight in the Word | Meditating on the law (Ps 1, Josh 1:8, Ps 119) |
| Learning, Understanding & Being Taught | Scripture as light and teacher (Ps 19, 119, Prov, Isa 28:10) |
| Not Ashamed / Approved Workman | Keeping the word and not being ashamed (Ps 119) |
| Scripture as Lamp & Light | Word as lamp/light (Ps 119, 2 Pet 1:19–21) |
| Searching & Receiving the Word | Searching Scripture, receiving the word (Acts 17:11, John 5:39, etc.) |
| Living by the Word | Living by every word (Deut 8:3, Matt 4:4, Ps 119, Rom 15:4) |
| Word as Sword; Read & Keep | Eph 6:17, Rev 1:3 |
| Psalm 119: More on the Word | Additional Ps 119 verses on the word |

### 3.3 Reading the table

- **Reference:** Book, chapter, and verse(s).
- **KJV:** King James Version text only.
- **흠정역 한글성경전서:** Korean text. Check against your print copy and edit in the repo if you want exact match.

---

## 4. Editing content

### 4.1 Where data lives

All verse data is in:

**`src/data/verses.ts`**

### 4.2 Data structure

- **Verse:** `ref` (e.g. `"2 Timothy 2:15"`), `kjv`, `korean`.
- **Category:** `id`, `title`, `description`, `verses` (array of verses).

### 4.3 Adding a verse

1. Open `src/data/verses.ts`.
2. Find the right category in the `categories` array.
3. Add a new object to that category’s `verses` array:

```ts
{
  ref: "Book 1:2",
  kjv: "KJV text here.",
  korean: "흠정역 한글성경전서 텍스트.",
},
```

4. Save; the table will update after refresh (or on hot reload in dev).

### 4.4 Editing Korean text

- Change the `korean` field for the verse in `src/data/verses.ts` to match your 흠정역 한글성경전서.

### 4.5 Adding a category

1. In `src/data/verses.ts`, add a new object to the `categories` array with `id`, `title`, `description`, and `verses`.
2. The home page will show the new section automatically.

---

## 5. Scripts reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (hot reload) at http://localhost:3000 |
| `npm run build` | Build for production |
| `npm start` | Run production server (run after `npm run build`) |
| `npm run lint` | Run ESLint |

---

## 6. Tech stack (for maintainers)

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Libre Baskerville (Google Fonts) for verse style

---

## 7. Troubleshooting

- **Port in use:** Use another port, e.g. `npm run dev -- -p 3001`.
- **Korean not showing correctly:** Ensure the file is saved as UTF-8 and the app uses a font that supports Hangul.
- **Build errors:** Run `npm install` again and `npm run build`; check Node version (18+).

---

## 8. See also

- [README](README.md) — Overview and quick run
- [QUICKSTART](QUICKSTART.md) — Minimal steps to run
- [TUTORIAL](TUTORIAL.md) — Step-by-step tutorial
