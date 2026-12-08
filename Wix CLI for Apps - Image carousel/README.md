# Image Carousel

A [Wix CLI](https://dev.wix.com/docs/wix-cli) app that lets site owners create and manage image carousels from the Wix dashboard, then display any of them on their site with a customizable **Editor React Component**.

Use this guide to explore the app, run it locally, connect AI tools (Wix Skills + Wix MCP), and rebuild the same pattern in your own Wix CLI project.

---

## Table of Contents

1. [What This App Does](#what-this-app-does)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Project Structure](#project-structure)
5. [Prerequisites](#prerequisites)
6. [Quick Start](#quick-start)
7. [Connect Wix Skills](#connect-wix-skills)
8. [Connect Wix MCP](#connect-wix-mcp)
9. [Build This App Yourself](#build-this-app-yourself-step-by-step)
10. [Manifest and Auto Panels](#manifest-and-auto-panels)
11. [Data Model](#data-model)
12. [Extensions in This App](#extensions-in-this-app)
13. [Manual Steps After Install](#manual-steps-after-install)
14. [CLI Commands Reference](#cli-commands-reference)
15. [Resources](#resources)

---

## What This App Does

Image Carousel gives site owners a complete solution for showing rotating image slides on their website. From the **Gallery Manager** dashboard page they create carousels, add slides (image, title, description, and an optional call-to-action button), reorder them, and choose whether the carousel autoplays and how fast. On the site, an **Editor React Component** renders the selected carousel with swipe, keyboard, and autoplay support. Its design (colors, typography, spacing, etc.) is editable in the editor through auto-generated panels, while a custom **Carousel settings** panel lets the owner pick which carousel to display.

The app is built entirely with the Wix CLI. It uses Wix Data collections as its backend, API routes for server-side operations, and the Wix Design System for the dashboard and the settings panel.

## Features

- **Multiple carousels** — Create named carousels and choose which one each component instance shows
- **Slides with call-to-action** — Each slide has an image, title, description, button text, and button URL
- **Ordering** — Slides are sorted by a `sortOrder` number and can be moved up or down
- **Active / inactive control** — Only active carousels and active slides are served to the live site
- **Autoplay settings** — Per-carousel autoplay toggle and interval (seconds)
- **Accessible, touch-friendly UI** — Keyboard navigation, swipe gestures, and `prefers-reduced-motion` support
- **Safe links** — Only `http(s)`, `mailto`, `tel`, and relative button URLs are rendered
- **Live preview in the dashboard** — Preview a carousel while editing it
- **Auto panels + custom panel** — Design controls are generated from the manifest; carousel selection uses a custom settings panel

---

## Architecture

The project is structured around three main layers:

1. **Data layer** — Two scoped Wix Data collections (`carousels`, `carousel-items`) defined in `src/extensions/backend/data-collections/`. Collection IDs use the format `<app-namespace>/carousels` and `<app-namespace>/carousel-items`.

2. **API layer** — HTTP route files under `src/api/` handle CRUD and the public slides endpoint. Dashboard-facing routes check that the caller is a signed-in dashboard user; the public `carousels/[id]/slides` route only returns active content. Shared helpers live in `src/lib/cms.ts`.

3. **Presentation layer** — A dashboard page and two modals (Wix Design System), the site Editor React Component, and its Editor settings panel.

---

## Project Structure

```
image-carousel/
├── .cursor/mcp.json         # Wix MCP config for Cursor (commit this for your team)
├── wix.config.mjs           # App ID, namespace, code identifier (you must configure this)
├── src/
│   ├── extensions.ts        # Registers all extensions with the Wix app builder
│   ├── api/                 # API routes (carousels, carousel items, slides, ordering)
│   ├── lib/                 # Server helpers (CMS access, image URLs, shared types)
│   └── extensions/
│       ├── backend/data-collections/            # CMS schema + extension registration
│       ├── dashboard/pages/my-page/             # Gallery Manager dashboard UI
│       ├── dashboard/modals/carousel-form/      # Create / edit carousel modal
│       ├── dashboard/modals/confirm-delete/     # Delete confirmation modal
│       ├── dashboard/shared/                    # API client, types, validation, modal contract
│       └── site/components/image-carousel/      # Editor React Component + settings panel
│           ├── image-carousel.tsx               # Main React component
│           ├── image-carousel.module.css        # Component styles
│           ├── image-carousel.generated.ts      # Auto-generated manifest (do not edit)
│           ├── image-carousel.extension.ts      # Extension config + manifest overrides
│           ├── panel.tsx                        # Settings panel (carousel picker)
│           └── panel.registration.ts            # Registers the settings panel
```

Every extension must be imported and chained in `src/extensions.ts`:

```typescript
export default app()
  .use(myPage)
  .use(carouselForm)
  .use(confirmDelete)
  .use(dataCollections)
  .use(imageCarousel)
  .use(imageCarouselPanel);
```

---

## Prerequisites

| Requirement | Details |
| --- | --- |
| **Node.js** | v20+ (see `.nvmrc`) |
| **npm** | Comes with Node |
| **Wix account** | [Sign up](https://www.wix.com/) if needed |
| **Wix Dev Center app** | Create a custom app (see Quick Start) |
| **Harmony test site** | Editor React Components require a Harmony site for testing |
| **AI editor (optional)** | [Cursor](https://cursor.com/), Claude Code, or Gemini with MCP support |

---

## Quick Start

### Step 1 — Create a Wix app in Dev Center

1. Go to [Wix Dev Center](https://manage.wix.com/studio/custom-apps/).
2. Click **Create New App** (or open an existing app).
3. Note your **App ID**.
4. Create an **app namespace** (required for data collections):
   - In the app, go to **Develop → Extensions**
   - Click **+ Create Extension** → **Data Collections** → **+ Create**
   - Follow the prompts to create a namespace if you do not have one yet
5. Copy your **Namespace**:
   - Click **⋮** (top right) → **View ID & keys**
   - Scroll to the **Namespace** field and copy the value
6. Choose a **code identifier** — a unique string for your app. Once set, it cannot be changed.

### Step 2 — Clone and install

```bash
git clone https://github.com/wix/cli-examples.git
cd "cli-examples/Wix CLI for Apps - Image carousel"
npm install
```

### Step 3 — Configure your app values

This repo ships with placeholders instead of real IDs. Replace them with your Dev Center values in **two** places.

**`wix.config.mjs`**

```js
const appId = '<YOUR_APP_ID>';          // your App ID

customExtensions({
  appId,
  projectId: 'image-carousel',
  namespace: '<YOUR_APP_NAMESPACE>',    // your namespace
  codeIdentifier: 'identifier_image_carousel', // your code identifier
}),
```

**`src/lib/cms.ts`** — the server code builds collection IDs from the namespace:

```ts
const NAMESPACE = '<YOUR_APP_NAMESPACE>';
```

If you change the code identifier, also update the `type` in `src/extensions/site/components/image-carousel/image-carousel.extension.ts` so it matches:

```ts
type: '<YOUR_CODE_IDENTIFIER>.ImageCarousel',
```

The `namespace` must match the namespace in Dev Center. It is used to build collection IDs like `<namespace>/carousels`.

### Step 4 — Log in to the Wix CLI

```bash
npx wix login
npx wix whoami
```

### Step 5 — Start local development

```bash
npm run dev
```

This runs `wix app dev`, which connects to your Wix app for live testing.

> When prompted to choose a site, select a **Harmony** site. Editor React Components are not supported on other site types.

### Step 6 — Build and preview on a real site

```bash
npm run build
npm run preview
```

`wix app preview` deploys a preview version you can install and test on a Harmony site.

### Step 7 — Release (when ready)

```bash
npm run release
```

> **Never commit secrets.** `wix app env` / `wix app dev` may create `.env.local` with your app's client credentials. It is already listed in `.gitignore` — keep it that way.

---

## Connect Wix Skills

[Wix Skills](https://dev.wix.com/docs/wix-cli/guides/development/about-wix-skills) are instruction files that teach AI coding assistants how to build Wix CLI extensions correctly — data collections, dashboard pages, Editor React Components, API routes, and more.

This example does not bundle the skills. To add them to your project:

```bash
npx skills add wix/skills
```

Update them later with:

```bash
wix skills update
```

> Keep the Wix CLI and Wix Skills in sync. When you upgrade `@wix/cli`, run `wix skills update` too.

---

## Connect Wix MCP

The [Wix MCP](https://dev.wix.com/docs/sdk/articles/use-the-wix-mcp/about-the-wix-mcp) (Model Context Protocol) server gives AI assistants access to Wix documentation search, SDK references, and (with auth) live site APIs.

This repo includes a Cursor config at `.cursor/mcp.json`. To connect:

1. Open **Cursor Settings → Tools & MCP** and add the Wix MCP from the MCP library, or use the config in `.cursor/mcp.json`.
2. Restart Cursor after saving changes.

See [About the Wix MCP](https://dev.wix.com/docs/sdk/articles/use-the-wix-mcp/about-the-wix-mcp) for other editors and auth options.

---

## Build This App Yourself (Step by Step)

If you want to recreate Image Carousel from scratch (or adapt this code), follow this order. Each phase depends on the previous one.

### Phase 1 — Project bootstrap

1. Create a Wix CLI app project:
   ```bash
   npm create @wix/app@latest
   ```
2. Set `appId`, `namespace`, and `codeIdentifier` in `wix.config.mjs`.
3. Run `npx wix login`.
4. Connect Wix Skills and Wix MCP in your AI editor.

### Phase 2 — Data collections

1. Create `src/extensions/backend/data-collections/carousels.ts` and `carousel-items.ts` (see [Data Model](#data-model)).
2. Register both in `data-collections.extension.ts` with `extensions.dataCollections()`.
3. Register the extension in `src/extensions.ts`.
4. Set permissions so items are readable by anyone (`itemRead: 'ANYONE'`) but writable only by CMS editors.

> The data collections extension also enables the site code editor automatically, which is required for Wix Data APIs to work reliably.

### Phase 3 — API routes

Create route files under `src/api/`:

| Route | Methods | Purpose |
| --- | --- | --- |
| `/carousels` | GET, POST | List all carousels with their items; create a carousel |
| `/carousels/[id]` | PATCH, DELETE | Update a carousel; delete it together with its items |
| `/carousels/[id]/items` | POST | Add a slide to a carousel |
| `/carousels/[id]/order` | PUT | Reorder slides |
| `/carousels/[id]/slides` | GET | **Public** — display settings and active slides for the site component |
| `/carousel-items/[id]` | PATCH, DELETE | Update or delete a single slide |

Server code reads and writes the collections with `@wix/data`:

```typescript
import { items } from '@wix/data';

await items.query(CAROUSEL_ITEMS).ascending('sortOrder').find();
```

The dashboard and settings panel call these routes with:

```typescript
import { httpClient } from '@wix/essentials';

await httpClient.fetchWithAuth(`${origin}${basePath}carousels`);
```

### Phase 4 — Dashboard page and modals

1. Create `src/extensions/dashboard/pages/my-page/my-page.tsx` using Wix Design System (`Page`, `Table`, `Card`, `Button`, etc.).
2. Implement:
   - Carousel list with status badges and an empty state
   - Carousel detail view with **Items**, **Settings**, and **Preview** tabs
   - Add/edit slide dialog with media-manager image picker
   - Move slides up/down and toggle active state
3. Create `carousel-form` and `confirm-delete` modals with `extensions.dashboardModal()`.
4. Create the `*.extension.ts` files with `extensions.dashboardPage()` / `extensions.dashboardModal()` and register them in `src/extensions.ts`.

### Phase 5 — Editor React Component

1. Create `image-carousel.tsx` — the component fetches `/carousels/[id]/slides` and renders the active slides with autoplay, swipe, and keyboard navigation.
2. Create `image-carousel.module.css` for styling.
3. Create `component.tsx` (live site) and `component.preview.tsx` (editor) that wire the component with default props.
4. Generate the manifest:
   ```bash
   npm run build
   npx wix generate manifest
   ```
5. Create `image-carousel.extension.ts` with `extensions.editorReactComponent()` and merge the generated manifest with your overrides.
6. Create the settings panel (`panel.tsx`) with a dropdown of carousels, and register it with `extensions.editorReactComponentPanel()` in `panel.registration.ts`. Point the component's `settings` action at the panel ID.
7. Register both in `src/extensions.ts`.

### Phase 6 — Validate and test

```bash
npm run typecheck
npm run build
npm run preview
```

Install the preview app on a Harmony test site, then:

1. Open **Gallery Manager** in the app dashboard → create a carousel and add slides → mark them active
2. Add the **Image Carousel** component to a page in the editor
3. Open the component's **Settings** → choose your carousel
4. Preview the site → confirm only active slides show, and autoplay/swipe work

---

## Manifest and Auto Panels

The manifest (in `image-carousel.generated.ts`) declares what site owners can customize. The CLI generates this file from your React component — you should not edit it by hand.

After any change to component structure, props, or CSS class selectors, regenerate it so the editor stays in sync:

```bash
npm run build
npx wix generate manifest
```

Learn more:

- [About Auto Panels](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/auto-panels/about-auto-panels)
- [About the Manifest](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/manifest-reference/about-the-manifest)

---

## Data Model

### Collection: `carousels`

| Field | Type | Notes |
| --- | --- | --- |
| `title` | TEXT | Display name; required, unique index |
| `isActive` | BOOLEAN | Only active carousels are served to the site |
| `autoplay` | BOOLEAN | Auto-advance slides |
| `interval` | NUMBER | Seconds between slides (min 1) |

### Collection: `carousel-items`

| Field | Type | Notes |
| --- | --- | --- |
| `carousel` | REFERENCE → carousels | Parent carousel |
| `title` | TEXT | Display field |
| `image` | IMAGE | Slide image |
| `description` | TEXT | Slide description |
| `buttonText` | TEXT | Call-to-action label |
| `buttonUrl` | URL | Call-to-action target |
| `sortOrder` | NUMBER | Sort order (ascending) |
| `isActive` | BOOLEAN | Only `true` items appear on the site |

### Scoped IDs

Defined in `src/lib/cms.ts`:

```typescript
export const CAROUSELS = `${NAMESPACE}/carousels`;
export const CAROUSEL_ITEMS = `${NAMESPACE}/carousel-items`;
```

Always use these constants — never hard-code collection IDs without the namespace prefix.

---

## Extensions in This App

| Extension | File | Purpose |
| --- | --- | --- |
| Data Collections | `backend/data-collections/` | Creates `carousels` and `carousel-items` on install |
| Dashboard Page | `dashboard/pages/my-page/` | Gallery Manager admin UI |
| Dashboard Modal | `dashboard/modals/carousel-form/` | Create / edit a carousel |
| Dashboard Modal | `dashboard/modals/confirm-delete/` | Delete confirmation |
| Editor React Component | `site/components/image-carousel/` | The carousel on the site, with auto panels |
| Editor Component Panel | `site/components/image-carousel/panel.*` | Custom settings panel to pick a carousel |

---

## Manual Steps After Install

After deploying or previewing the app on a Harmony site:

1. **Install the app** on a Harmony site (via preview link or App Market).
2. **Open the app dashboard** → **Gallery Manager** → create at least one carousel with active slides.
3. **In the Harmony editor**, add the **Image Carousel** component to a page.
4. **Open the component's Settings** → select a carousel.
5. **Preview or publish** the site to see the live carousel.

---

## CLI Commands Reference

| Command | Description |
| --- | --- |
| `npm run dev` | Start local dev server (`wix app dev`) |
| `npm run build` | Build the app (`wix app build`) |
| `npm run typecheck` | Type-check the project (`tsc --noEmit`) |
| `npm run preview` | Deploy preview version for testing on a site |
| `npm run release` | Release a new app version |
| `npx wix login` | Authenticate CLI with your Wix account |
| `npx wix whoami` | Show logged-in account |
| `npx wix generate` | Scaffold a new extension |
| `npx wix generate manifest` | Regenerate the Editor React Component manifest |
| `wix skills update` | Update Wix Skills to latest version |
| `npx skills add wix/skills` | Add Wix Skills to a project |

---

## Resources

- [Wix CLI documentation](https://dev.wix.com/docs/wix-cli)
- [About Editor React Components](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/about-editor-react-components)
- [About Wix Skills](https://dev.wix.com/docs/wix-cli/guides/development/about-wix-skills)
- [About the Wix MCP](https://dev.wix.com/docs/sdk/articles/use-the-wix-mcp/about-the-wix-mcp)
- [Wix Skills repository](https://github.com/wix/skills)
- [Wix Data SDK](https://dev.wix.com/docs/sdk/backend-modules/data/items/introduction)
- [Wix Design System](https://www.wixdesignsystem.com/)
