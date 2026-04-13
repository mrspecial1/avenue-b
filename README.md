# Avenue B Design Build

Premium construction & design-build website for **Avenue B Design Build** — Austin, Texas.

Built with **React + Vite**, deployable in minutes to **Vercel**.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production
```bash
npm run build
```

---

## 📁 Project Structure

```
avenue-b/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx / .module.css
│   │   ├── Hero.jsx / .module.css
│   │   ├── StatsBar.jsx / .module.css
│   │   ├── About.jsx / .module.css
│   │   ├── Services.jsx / .module.css
│   │   ├── Projects.jsx / .module.css
│   │   ├── WhyUs.jsx / .module.css
│   │   ├── Testimonials.jsx / .module.css
│   │   ├── Contact.jsx / .module.css
│   │   └── Footer.jsx / .module.css
│   ├── data/
│   │   └── index.js         ← All site copy & data
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   └── tokens.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── vercel.json
└── package.json
```

---

## 🌐 Deploy to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
```

### Option B — GitHub + Vercel Dashboard

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/avenue-b.git
git push -u origin main
```
2. Go to vercel.com → Add New Project → Import your repo → Deploy ✅

---

## ✏️ Customization

- **All copy & data** → `src/data/index.js`
- **Colors / theme** → `src/styles/tokens.js`
- **Hero image** → `src/components/Hero.module.css` (.bg background url)
- **Contact form** → Replace the setTimeout in Contact.jsx with Formspree/EmailJS

### Formspree wiring example:
```js
const res = await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form),
});
```

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 | UI framework |
| Vite 8 | Build tool & dev server |
| CSS Modules | Scoped component styles |
| Google Fonts | Playfair Display + Inter |

Zero UI libraries. Tiny bundle. Fast load.
