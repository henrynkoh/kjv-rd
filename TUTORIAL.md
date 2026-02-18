# Tutorial: Rightly Dividing the Word of Truth

Step-by-step guide from zero to running the app and making a small edit.

---

## Step 1: Have Node.js installed

1. Go to [nodejs.org](https://nodejs.org) and download the **LTS** version.
2. Install it (default options are fine).
3. Open a terminal and run:
   ```bash
   node -v
   npm -v
   ```
   You should see version numbers (e.g. `v20.x.x` and `10.x.x`).

---

## Step 2: Get the project and install

1. Open a terminal.
2. Go to the project folder:
   ```bash
   cd /path/to/kjv-rd
   ```
   (Replace `/path/to/kjv-rd` with your actual path.)
3. Install dependencies:
   ```bash
   npm install
   ```
   Wait until it finishes without errors.

---

## Step 3: Run the app

1. In the same folder, run:
   ```bash
   npm run dev
   ```
2. When you see something like “Ready in …” and “Local: http://localhost:3000”, open a browser.
3. Go to **http://localhost:3000**.
4. You should see the title “Rightly Dividing the Word of Truth” and tables of verses (KJV + 흠정역).

---

## Step 4: Use the app

1. **Scroll** to see all categories (The Charge, The Word of Truth, etc.).
2. **Read** the tables: first column = reference, second = KJV, third = 흠정역 한글성경전서.
3. Use the **intro quote** (2 Timothy 2:15) as the theme for the whole page.

---

## Step 5: Edit one verse (optional)

1. Stop the dev server (Ctrl+C in the terminal) if you prefer, or leave it running.
2. Open the file **`src/data/verses.ts`** in your editor.
3. Find a category, e.g. “The Charge: Study & Rightly Divide”.
4. Locate a verse object, e.g.:
   ```ts
   {
     ref: "2 Timothy 2:15",
     kjv: "Study to shew thyself approved...",
     korean: "네가 진리의 말씀을 바르게 나누어...",
   },
   ```
5. Change only the **Korean** text to match your 흠정역 (or fix a typo). Save the file.
6. If `npm run dev` is running, the page will reload and show your change. If not, run `npm run dev` again and refresh the browser.

---

## Step 6: Build for production (optional)

1. In the project folder:
   ```bash
   npm run build
   ```
2. Then:
   ```bash
   npm start
   ```
3. Open http://localhost:3000 again. You’re now running the built app.

---

## What you’ve learned

- Installed dependencies with `npm install`.
- Ran the app with `npm run dev` and opened it in the browser.
- Found verse data in `src/data/verses.ts` and edited one Korean verse.
- Built and ran the app for production with `npm run build` and `npm start`.

For more detail, see [MANUAL.md](MANUAL.md). For the shortest path, see [QUICKSTART.md](QUICKSTART.md).
