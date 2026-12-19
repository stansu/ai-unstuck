# AI Unstuck

[![tests](https://github.com/stansu/ai-unstuck/actions/workflows/ci.yml/badge.svg)](https://github.com/stansu/ai-unstuck/actions/workflows/ci.yml)

> 🌐 English | [繁體中文](README.zh-TW.md)

> When you are stuck, do not rush to switch to another AI.

**Live: <https://stansu.github.io/ai-unstuck/>** · **Source: <https://github.com/stansu/ai-unstuck>**

A bilingual (Traditional Chinese / English) practical AI field guide for non-engineers. It uses a three-step diagnostic to locate "task × blocker" and produces an immediately actionable diagnosis: three concrete actions, a copy-ready prompt, the most common traps, and a handoff pack so the next AI can continue without starting over.

![AI Unstuck home](docs/preview.png)

## What it is

Most AI sessions get stuck not because the model is too weak, but because the task was not stated clearly. This site does not offer another "100 magic prompts" list; it helps you break the problem down:

- **Guided diagnosis** — choose a task → choose a blocker → optionally add context. Thirty core diagnostic paths; the output is assembled dynamically from your task description, what you already tried, and your latest progress rather than being 30 fixed texts.
- **Actionable result page** — three actions, a customisable copy-ready prompt, traps to avoid and the next step.
- **AI Handoff pack** — bundles the task, blocker, three actions, starter prompt and latest progress into a continuation prompt and Markdown file you can paste into another model.
- **Markdown export** — download the full diagnosis and handoff pack for records, e-mail, or another AI tool.
- **Bilingual** — every screen and guide is available in Traditional Chinese and English and can be switched at any time.
- **Shareable** — a share link contains only the task and blocker, never the text you typed.
- **Completely static** — no backend, no API keys, no tracking scripts; input stays in the browser.
- **Print-friendly** — the result page has a print / save-as-PDF layout.
- **Accessible** — keyboard operation, visible focus, semantic markup, reduced-motion support; checked with axe WCAG 2.2 AA rules at 0 violations.

### AI handoff pack

Bundle the current diagnosis and latest progress and paste it into the next model; it can also be downloaded as Markdown.

![AI handoff pack](docs/handoff.png)

### Five tasks × six blockers

| Task | Blocker |
| --- | --- |
| Writing & communication | Don't know how to ask |
| Organise & summarise | The answer is too generic |
| Learn & understand | Afraid it will hallucinate |
| Plan & decide | The format is never right |
| Data & tables | Going back and forth |
|  | Afraid to paste data |

## Architecture

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- Plain CSS design system; no UI framework or external font requests
- Hash routing, so GitHub Pages needs no SPA fallback
- `base: './'` works at the account root, a project sub-path or a custom domain
- State: language in `localStorage`; current diagnosis draft and handoff progress in `sessionStorage` (cleared when the tab closes)

```text
src/
├── App.tsx                 routing, language, draft state
├── components/
│   ├── Chrome.tsx          header, footer, brand markup
│   └── Icons.tsx           inline SVG icons
├── content/
│   ├── types.ts            content model and ID validation
│   ├── zh.ts               Traditional Chinese copy
│   ├── en.ts               English copy
│   └── prompt.ts           prompt assembly logic
├── lib/
│   ├── clipboard.ts        copy and Web Share
│   ├── download.ts         Markdown download
│   ├── draft.ts            diagnosis draft type
│   └── router.ts           hash routing
├── pages/
│   ├── Home.tsx
│   ├── Wizard.tsx
│   └── Result.tsx
└── styles.css              design tokens, layout, responsive and print styles
```

## Local development

Requires Node.js 20.19+ (22 recommended).

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run typecheck
npm run build
npm run preview
npm test
```

> Tests use Node's built-in test runner with TypeScript type stripping; use Node 22 (CI uses Node 22). The production build still needs only Node 20.19+.

## Editing content

Copy and UI strings are centralised in:

- `src/content/zh.ts` — Traditional Chinese
- `src/content/en.ts` — English
- `src/content/types.ts` — field definitions

Each blocker contains `steps` (the three actions), `promptRules` (rules injected into the prompt), `avoid` (traps), and `related` (further blockers). When adding a task or blocker, update `GOAL_IDS` / `PAIN_IDS`, both languages, and `goalIcons` / `painIcons`. TypeScript verifies that both language structures are complete.

## Deploy to GitHub Pages

1. Create a public repository (e.g. `ai-unstuck`).
2. Push this project to `main`.
3. Repository **Settings → Pages**, set **Source** to **GitHub Actions**.
4. `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
5. The site is served at `https://<user>.github.io/ai-unstuck/`.

No change to `base` in `vite.config.ts` is needed.

## Privacy and limits

- This is a static guide; it does not call ChatGPT, Claude or Gemini directly. Prompts are pasted into your AI tool by you.
- No backend, database, API keys or analytics.
- Language is stored in the browser; the draft lives only in the current tab's `sessionStorage`; share links do not include draft text.
- The guide is general advice, not legal, security, financial or medical advice. Check company policy and tool terms before handling sensitive data.

## Roadmap

- [ ] Blocker search and tag filtering
- [ ] More tasks (customer service, sales, HR, teaching)
- [x] One-click Markdown download / copy full diagnosis
- [ ] User-defined context templates (still frontend-only)
- [ ] Optional site analytics (off by default)

## Tests

```bash
npm test
```

6 tests (`node --test` with Node 22 TypeScript type stripping) cover zh/en content parity, each blocker's steps (3), prompt rules, traps and valid related links, prompt assembly in both languages, the handoff prompt, and the Markdown export. CI runs `npm run typecheck` and `npm test` on Node 22 in `.github/workflows/ci.yml`.

## License

No license file yet. See the repository for the current status.
