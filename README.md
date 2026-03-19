# Basic-To-Do-List-Application
A Basic To-Do List Application created using React,Vite and CSS


# Focus. — A Minimal To-Do App with Daily Motivation

A beautifully designed, dark-first productivity app built with **React** and custom CSS. It features full task management, a live motivational quote slideshow, and a smooth dark/light mode toggle.

![Focus App](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite) ![License](https://img.shields.io/badge/License-MIT-green?style=flat)

---

## Features

- **Create, Read, Update & Delete** tasks with smooth animations
- **Motivational Quote Slideshow** — 15 quotes, auto-advances every 20 seconds with a live progress bar, manual navigation, and dot indicators
- **Dark / Light Mode** toggle with a pill switch
- **Progress Ring** — animated SVG circle showing your completion percentage
- **Filter Tabs** — view All, Active, or Completed tasks
- **Empty States** — friendly messages for each filter view
- **Validation** — prevents empty task submission with a shake animation
- **Animated task items** — clip-path pop-in on add, slide-out on delete
- Zero external dependencies beyond React itself

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI & state management |
| Vite | Dev server & bundler |
| CSS-in-JS (injected `<style>`) | All styling — no Tailwind or CSS files needed |
| Google Fonts | Cormorant Garamond + Space Grotesk |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/focus-todo-app.git
cd focus-todo-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The optimized output will be in the `dist/` folder, ready to deploy anywhere (Vercel, Netlify, GitHub Pages, etc.).

---

## Project Structure

```
focus-todo-app/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx          ← Main app (all components live here)
│   └── main.jsx         ← React entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### Component Overview

| Component | Responsibility |
|-----------|---------------|
| `App` | Global state, dark mode, task CRUD logic |
| `QuoteSlideshow` | Quote rotation, progress bar, dot nav, manual controls |
| `ProgressRing` | SVG animated completion ring |
| `TaskInput` | Controlled input, Enter key, shake validation |
| `TaskList` | Filter logic, empty state rendering |
| `TaskItem` | Checkbox, inline edit, enter/exit animations |

---

## Customization

### Add or Edit Quotes

Open `src/App.jsx` and find the `ALL_QUOTES` array near the top:

```js
const ALL_QUOTES = [
  { text: "Your custom quote here.", author: "Author Name" },
  // add as many as you like...
];
```

### Change the Slideshow Duration

Find the `DURATION` constant (in seconds):

```js
const DURATION = 20; // change to any number of seconds
```

### Switch the Color Theme

CSS custom properties are defined in the `STYLES` string at the top of `App.jsx`. Edit the `:root` block for dark mode or the `.light` block for light mode.

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Acknowledgements

- Fonts: [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) & [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) via Google Fonts
- Built with [Vite](https://vitejs.dev/) + [React](https://react.dev/)
