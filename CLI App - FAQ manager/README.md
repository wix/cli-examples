# FAQ Manager

A [Wix CLI](https://dev.wix.com/docs/wix-cli) app that lets site owners create and manage FAQ sections from the Wix dashboard, then display them on their site with a customizable accordion widget.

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
10. [Data Model](#data-model)
11. [Extensions in This App](#extensions-in-this-app)
12. [Manual Steps After Install](#manual-steps-after-install)
13. [CLI Commands Reference](#cli-commands-reference)
14. [Resources](#resources)

---

## What This App Does

FAQ Manager gives site owners a complete solution for adding frequently asked questions to their websites. From the Wix dashboard, they can organize questions into groups called sets, write answers with rich text formatting, control which items are published, and reorder them as needed. On the site itself, a custom element widget displays the selected FAQ set as an interactive accordion where visitors click a question to reveal its answer.

The app is built entirely with the Wix CLI and uses Wix Data collections as its backend, Astro API routes for server-side operations, and the Wix Design System for the dashboard interface. The site widget is a React component converted to a web component using `react-to-webcomponent` so it runs natively inside any Wix site.

## Features

- **FAQ sets** — Group questions into named sets (e.g. "Shipping", "Returns")
- **Rich-text answers** — Answers use the `RICH_TEXT` field type
- **Publish control** — Only published items appear on the live site
- **Ordering** — Items are sorted by an `order` number field
- **Editor preview** — Widget shows sample content in the Editor so owners see layout before selecting real data
- **Searchable dashboard** — Filter FAQ sets by name
- **Cascade delete** — Deleting a set removes all its child items

---

## Architecture

The project is structured around three main layers:

1. **Data layer** — Two scoped Wix Data collections (`faq-sets`, `faq-items`) defined in `src/extensions/backend/data-collections/faq.ts`. Collection IDs use the format `<app-namespace>/faq-sets` and `<app-namespace>/faq-items`.

2. **API layer** — Four Astro route files under `src/pages/api/` handle CRUD. All use `auth.elevate()` from `@wix/essentials` so the app can read and write collections with elevated permissions.

3. **Presentation layer** — Dashboard React page (Wix Design System components), site widget (React → web component), and widget settings panel (Editor sidebar).

---

## Project Structure

```
faq-manager/
├── .agents/skills/          # Wix Skills — AI instructions for building Wix CLI extensions
├── .cursor/mcp.json         # Wix MCP config for Cursor (commit this for your team)
├── skills-lock.json         # Locked versions of installed Wix Skills
├── wix.config.json          # App ID, namespace, project ID (you must configure this)
├── AGENTS.md                # Entry point for AI agents working in this repo
├── src/
│   ├── extensions.ts        # Registers all extensions with the Wix app builder
│   ├── types.ts             # Shared TypeScript interfaces
│   ├── pages/api/           # Astro API routes (faq-sets, faq-items)
│   └── extensions/
│       ├── backend/data-collections/   # CMS schema + extension registration
│       ├── dashboard/pages/my-page/    # FAQ Manager dashboard UI
│       ├── dashboard/modals/my-modal/  # Example dashboard modal
│       └── site/widgets/faq-widget/    # Site widget + settings panel
```

Every extension must be imported and chained in `src/extensions.ts`:

```typescript
export default app()
  .use(myPage)
  .use(faqWidget)
  .use(dataCollections);
  // ... other extensions
```

---

## Prerequisites

| Requirement | Details |
| --- | --- |
| **Node.js** | v20+ (this project uses v22 — see `.nvmrc`) |
| **npm** | Comes with Node |
| **Wix account** | [Sign up](https://www.wix.com/) if needed |
| **Wix Dev Center app** | Create a custom app (see Quick Start) |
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

### Step 2 — Clone and install

```bash
git clone <your-repo-url>
cd faq-manager
npm install
```

### Step 3 — Configure `wix.config.json`

Replace the placeholders with your Dev Center values:

```json
{
  "appId": "<YOUR_APP_ID>",
  "namespace": "<YOUR_APP_NAMESPACE>",
  "projectId": "faq-manager",
  "projectType": "App"
}
```

The `namespace` must match the namespace in Dev Center. It is used to build collection IDs like `<namespace>/faq-sets`.

### Step 4 — Log in to the Wix CLI

```bash
npx wix login
npx wix whoami
```

### Step 5 — Start local development

```bash
npm run dev
```

This runs `wix dev`, which starts the Astro dev server and connects to your Wix app for live testing.

### Step 6 — Build and preview on a real site

```bash
npm run build
npm run preview
```

`wix preview` deploys a preview version you can install and test on a Wix site.

### Step 7 — Release (when ready)

```bash
npm run release
```

---

## Connect Wix Skills

[Wix Skills](https://dev.wix.com/docs/wix-cli/guides/development/about-wix-skills) are instruction files that teach AI coding assistants how to build Wix CLI extensions correctly — data collections, dashboard pages, site widgets, API routes, and more.

This repo already includes skills under `.agents/skills/`, tracked in `skills-lock.json`.

**If you cloned this repo**, skills are already installed. Update them with:

```bash
wix skills update
```

**If you are starting a new Wix CLI project**, add skills with:

```bash
npx skills add wix/skills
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

If you want to recreate FAQ Manager from scratch (or adapt this code), follow this order. Each phase depends on the previous one.

### Phase 1 — Project bootstrap

1. Create a Wix CLI app project (or use this repo as a template).
2. Set `appId` and `namespace` in `wix.config.json`.
3. Run `npx wix login`.
4. Connect Wix Skills and Wix MCP in your AI editor.

### Phase 2 — Data collections

1. Create `src/extensions/backend/data-collections/faq.ts` with two collections:
   - **`faq-sets`** — `name` (TEXT), unique index on `name`
   - **`faq-items`** — `set` (REFERENCE → faq-sets), `question`, `answer` (RICH_TEXT), `order`, `isPublished`
2. Export scoped collection IDs: `` `${namespace}/faq-sets` `` and `` `${namespace}/faq-items` ``
3. Register the data collections extension in `src/extensions.ts`
4. Set permissions so items are readable by anyone (`itemRead: 'ANYONE'`) but writable only by CMS editors

> The data collections extension also enables the site code editor automatically, which is required for Wix Data APIs to work reliably.

### Phase 3 — API routes

Create four Astro API files under `src/pages/api/`:

| Route | Methods | Purpose |
| --- | --- | --- |
| `/api/faq-sets` | GET, POST | List sets with item counts; create set |
| `/api/faq-sets/[id]` | PUT, DELETE | Rename set; delete set and all child items |
| `/api/faq-items` | GET, POST | List items (filter by `set`, `published`); create item |
| `/api/faq-items/[id]` | PUT, DELETE | Update or delete single item |

All routes must use:

```typescript
import { auth } from '@wix/essentials';
import { items } from '@wix/data';

await auth.elevate(items.query)(collectionId)...
await auth.elevate(items.insert)(collectionId, data)...
```

Dashboard and settings panel call these routes with:

```typescript
import { httpClient } from '@wix/essentials';

await httpClient.fetchWithAuth(`${BASE_URL}/api/faq-sets`);
```

### Phase 4 — Dashboard page

1. Create `src/extensions/dashboard/pages/my-page/my-page.tsx` using Wix Design System (`Page`, `Table`, `Card`, `Button`, etc.).
2. Implement:
   - Searchable table of FAQ sets with item counts
   - "Add FAQ Set" and "Edit" actions opening a modal
   - Modal for creating/editing sets and their items (questions, answers, publish toggle, order)
   - Delete confirmation that calls `DELETE /api/faq-sets/[id]`
3. Create `my-page.extension.ts` with `extensions.dashboardPage()`.
4. Register in `src/extensions.ts`.

### Phase 5 — Site widget

1. Create `faq-widget.tsx`:
   - Convert React to a web component with `react-to-webcomponent`
   - Accept `faqSetId` prop (mapped from `faq-set-id` HTML attribute)
   - In **Editor** mode (`wixWindow.viewMode() === 'Editor'`): show 3 sample items
   - On **live/preview** site: query `@wix/data` for published items in the selected set
   - Render accordion UI with expand/collapse
2. Create `faq-widget.panel.tsx`:
   - Fetch sets from `/api/faq-sets`
   - Show dropdown of sets
   - Save selection with `widget.setProp('faq-set-id', value)`
3. Create `faq-widget.extension.ts` with `extensions.customElement()`.
4. Register in `src/extensions.ts`.

### Phase 6 — Validate and test

```bash
npm run build
npm run preview
```

Install the preview app on a test site, then:

1. Open **FAQ Manager** in the app dashboard → create a set and items → publish some
2. Add the **FAQ Widget** to a page in the Editor
3. Open widget settings → select your FAQ set → Save
4. Preview the site → confirm the accordion shows published items only

---

## Data Model

### Collection: `faq-sets`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | TEXT | Display name; unique index |

### Collection: `faq-items`

| Field | Type | Notes |
| --- | --- | --- |
| `set` | REFERENCE → faq-sets | Parent set |
| `question` | TEXT | Display field |
| `answer` | RICH_TEXT | HTML content |
| `order` | NUMBER | Sort order (ascending) |
| `isPublished` | BOOLEAN | Only `true` items appear on site |

### Scoped IDs

Defined in `src/extensions/backend/data-collections/faq.ts`:

```typescript
export const faqSetsCollectionId = `${namespace}/faq-sets`;
export const faqItemsCollectionId = `${namespace}/faq-items`;
```

Always use these constants — never hard-code collection IDs without the namespace prefix.

---

## Extensions in This App

| Extension | File | Purpose |
| --- | --- | --- |
| Data Collections | `backend/data-collections/` | Creates `faq-sets` and `faq-items` on install |
| Dashboard Page | `dashboard/pages/my-page/` | FAQ Manager admin UI |
| Site Widget | `site/widgets/faq-widget/` | Accordion widget + Editor settings panel |
| Dashboard Modal | `dashboard/modals/my-modal/` | Example modal (not required for core FAQ flow) |
| Embedded Script | `site/embedded-scripts/test-pop-up/` | Example embedded script (not required for core FAQ flow) |

The FAQ feature only requires **Data Collections**, **Dashboard Page**, **Site Widget**, and **API routes**. The modal and embedded script are optional examples you can remove when simplifying the app.

---

## Manual Steps After Install

After deploying or previewing the app on a site:

1. **Install the app** on a Wix site (via preview link or App Market).
2. **Open the app dashboard** → **FAQ Manager** → create at least one FAQ set with published items.
3. **In the Wix Editor**, add the **FAQ Widget** to a page.
4. **Open widget settings** (sidebar) → select an FAQ set → click **Save**.
5. **Preview or publish** the site to see live FAQ content.

---

## CLI Commands Reference

| Command | Description |
| --- | --- |
| `npm run dev` | Start local dev server (`wix dev`) |
| `npm run build` | Build the app (`wix build`) |
| `npm run preview` | Deploy preview version for testing on a site |
| `npm run release` | Release a new app version |
| `npx wix login` | Authenticate CLI with your Wix account |
| `npx wix whoami` | Show logged-in account |
| `npx wix generate` | Scaffold a new extension |
| `wix skills update` | Update Wix Skills to latest version |
| `npx skills add wix/skills` | Add Wix Skills to a project |

---

## Resources

- [Wix CLI documentation](https://dev.wix.com/docs/wix-cli)
- [About Wix Skills](https://dev.wix.com/docs/wix-cli/guides/development/about-wix-skills)
- [About the Wix MCP](https://dev.wix.com/docs/sdk/articles/use-the-wix-mcp/about-the-wix-mcp)
- [Wix Skills repository](https://github.com/wix/skills)
- [Wix Data SDK](https://dev.wix.com/docs/sdk/backend-modules/data/items/introduction)
- [Wix Design System](https://www.wixdesignsystem.com/)
