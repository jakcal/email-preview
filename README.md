# 📧 Email Preview

A fast, in-browser **HTML email designer** — write email markup in a Monaco (VS Code) editor on the left and see it render live at real device resolutions on the right. Built for people who hand-write transactional and marketing emails and want to check how they look on a phone, tablet, and desktop before hitting send.

![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)

## ✨ Features

- **Live preview** — the render updates as you type, in a sandboxed iframe.
- **True-resolution device frames** — the email renders at the device's real pixel width (iPhone SE → iPad Pro → Desktop) and scales to fit, so wrapping and media queries behave exactly as they will in a real client.
- **Monaco editor** — full VS Code editing: syntax highlighting, auto-closing tags, folding, word wrap, and IntelliSense.
- **Starter templates** — Newsletter, Welcome, Receipt, and Promo, one click away.
- **Copy & download** — copy the HTML to your clipboard or export it as `email.html`.
- **Light / dark UI** — toggle the app theme; the editor theme follows.
- **Autosave** — your markup and theme persist to `localStorage`, so a refresh never loses your work.
- **Live stats** — line count, byte size, and the current preview scale.

## 🚀 Getting started

```bash
pnpm install
pnpm dev
```

Then open the printed local URL (default http://localhost:5173).

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite dev server with HMR |
| `pnpm build` | Type-check and build for production into `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint` | Run ESLint |

## 🧩 How it works

The preview renders your markup into a sandboxed `<iframe srcDoc>` at the selected device's exact resolution. A `ResizeObserver` measures the available panel and applies a CSS `transform: scale()` so the full device is always visible — the frame you see is a faithful, scaled-down copy of the real thing, not a reflowed approximation.

## 🛠 Tech stack

- **[Vite](https://vitejs.dev/)** + **[React 19](https://react.dev/)** + **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com/)** with shadcn-style UI primitives (Radix / Base UI)
- **[@monaco-editor/react](https://github.com/suren-atoyan/monaco-react)** for the editor
- **[Hugeicons](https://hugeicons.com/)** for iconography

## 📁 Project structure

```
src/
├── components/
│   ├── EmailPreview.tsx   # main split-pane editor + preview
│   └── ui/                # shadcn-style primitives (button, select, …)
├── lib/
│   ├── templates.ts       # starter email templates
│   └── utils.ts
├── App.tsx
└── index.css              # Tailwind v4 theme tokens
```

## 📄 License

MIT
