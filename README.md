<div align="center">

<h1>
  <img src="./public/logo.png" alt="Atlas Munich Logo" height="42" style="vertical-align: middle; border-radius: 8px; margin-right: 8px;" />
  <span style="vertical-align: middle;">Atlas Munich</span>
</h1>

**Your Complete Guide to Thriving in Munich**

![Atlas Munich Screenshot](./public/og/en.png)

Built by Hamza Chaouki, for the Moroccan community. Everything you need to navigate life in Munich, from your first Anmeldung to finding the best tajine in town.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[🌐 Live Demo](https://atlasmunich.de) · [📖 Documentation](#features) · [🐛 Report Bug](../../issues) · [✨ Request Feature](../../issues)

</div>

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Internationalization](#internationalization)
- [Contributing](#contributing)
- [License](#license)

## 🌍 About

Atlas Munich is a comprehensive web platform designed to help members of the Moroccan community navigate life in Munich, Germany. Whether you're a newcomer or a long-time resident, this guide provides essential information about:

- 🏠 **Housing & Registration** - Finding accommodation and completing bureaucratic procedures
- 🍽️ **Food & Dining** - Discovering halal restaurants and Moroccan cuisine
- 🩺 **Health Insurance** - What cover you need, what it costs and how to find a doctor
- 📚 **Practical Guides** - Step-by-step tutorials for common tasks
- 🗺️ **Places & Services** - Community-recommended locations
- ❓ **FAQs** - Answers to frequently asked questions
- 💬 **AI Chat Guides** - Persona-driven assistants for housing, bureaucracy, academics, and healthcare

## ✨ Features

- **Sourced guides**: first 30 days, housing, Anmeldung, residence permit, changing studies, health insurance, first semester, student jobs, staying after graduation, tax return, letters and scams, and everyday apps. Each one names its official source and the day it was last checked, and warns once that is six months ago.
- **Three languages**: English, French and German, down to the search results, the FAQs and the link previews.
- **Assistants that read the guides**: they answer from the site's own pages, link to them, and say so when we have not written about something.
- **Search that tolerates typos**, in the language you type.
- **Map** of community-recommended places, with a trip planner.
- **Works offline**: an installable PWA, for the queue at the KVR.
- **No accounts**: whatever is personal stays in your browser.

## 🛠️ Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack), [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/), [Phosphor](https://phosphoricons.com/)
- [next-intl](https://next-intl.dev/) for translations
- [AI SDK](https://ai-sdk.dev/) with OpenAI for the assistants
- [Leaflet](https://leafletjs.com/) for the map
- [Serwist](https://serwist.pages.dev/) for the service worker
- [Vitest](https://vitest.dev/), ESLint, Prettier, Husky

## 🚀 Getting Started

### Prerequisites

- **Node.js 24** (20.9 or later should work) and npm
- **Git** for version control

### Quick Start

1. **Clone the repository**

```bash
git clone https://github.com/HamzaChx/Atlas-Munich.git
cd Atlas-Munich
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure it (optional)**

```bash
cp .env.example .env.local
```

| Variable                    | What it does          | Without it                                         |
| --------------------------- | --------------------- | -------------------------------------------------- |
| `OPENAI_API_KEY`            | Powers the assistants | The site works; the chats say they are unavailable |
| `NEXT_PUBLIC_CARTO_API_KEY` | CARTO map tiles       | Every map tile is stamped "API key required"       |

4. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

```bash
npm run dev           # Development server
npm run build         # Production build, then the service worker
npm run start         # Serve the production build
npm test              # Tests: content, search, assistants, API
npm run typecheck     # TypeScript
npm run lint          # ESLint (lint:fix to fix)
npm run format        # Prettier (format:check to check only)
npm run check         # Everything CI checks, except the build
```

`git commit` lints and formats what you staged. GitHub Actions runs `check` and the build on every pull request.

## 📁 Project Structure

```
src/
├── app/[locale]/     # Pages
├── app/api/          # chat, search, directions
├── chatbot/          # Personas, prompts and tools of the assistants (see its README)
├── components/       # React components
├── data/             # Guides, FAQs and places, with .fr and .de overlays
├── i18n/             # Locale routing
└── lib/              # Search ranking, metadata, rate limits, helpers
messages/             # Interface texts (en, fr, de)
scripts/              # Asset generation (link previews, line art)
tests/                # Vitest
```

## ✍️ Editing the content

Guides live in `src/data/guides.ts` in English, with French and German overlays in `guides.fr.ts` and `guides.de.ts` matched by `id`. FAQs work the same way.

Every guide section has the same shape, so readers can skim it: a `title` that names a task, an `answer` that says what to do in one or two sentences, `content` with the steps or a table, and an optional `warning` for a costly mistake. Announced changes go in `updates`: with a `from` date once they are decided, without one while they are only planned. Move them into the text and delete the entry once they are old news. `npm test` checks that all three languages state the same figures.

1. Change the fact in all three languages.
2. Move `lastVerified` only if you re-read the official source that day.
3. Run `npm test`. It fails on a missing translation, a link to a guide that does not exist, an em dash or an emoji.

The assistants and the search read the same files, so there is nothing else to update.

## 🌐 Internationalization

The project supports three languages:

- English (`en`)
- French (`fr`)
- German (`de`)

Interface texts are in `messages/`. Every key has to exist in all three files.

A Moroccan Arabic (Darija) locale is on the roadmap but not implemented yet.

## 🤝 Contributing

We welcome contributions from the community! Here's how to get started:

### **Quick Contribution Guide**

1. **Fork & Clone**

   ```bash
   git clone https://github.com/YOUR_USERNAME/Atlas-Munich.git
   cd Atlas-Munich
   npm install
   ```

2. **Create a Feature Branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Write clean, readable code
   - Follow existing patterns and conventions
   - The pre-commit hook will auto-format and lint your code

4. **Commit Your Changes**

   ```bash
   git add .
   git commit -m "Add: brief description of your changes"
   ```

   The pre-commit hook will automatically:
   - Fix linting issues
   - Format your code
   - Remove unused imports

5. **Push & Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   Then open a Pull Request on GitHub.

### **Contribution Tips**

- **Small PRs** - Focus on one feature/fix at a time
- **Clear Commits** - Use descriptive commit messages
- **Test Locally** - Run `npm run dev` and test your changes
- **Check it** - Run `npm run check` and `npm run build` before opening the pull request

The automated tools will help keep your code clean, so focus on solving the problem!

## 📄 License

Distributed under the MIT License. See `LICENSE` file for more information.

## 💬 Contact

Project Link: [https://github.com/HamzaChx/Atlas-Munich](https://github.com/HamzaChx/Atlas-Munich)
