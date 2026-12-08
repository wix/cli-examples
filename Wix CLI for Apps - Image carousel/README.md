# Wix CLI for Apps - Image Carousel

A [Wix CLI for Apps](https://dev.wix.com/docs/wix-cli) example that lets site owners manage image carousels from the Wix dashboard and display them on their site with an **Editor React Component**.

It combines three kinds of extensions: **CMS data collections** (backend), a **dashboard page** with modals (dashboard), and an **Editor React Component** with a settings panel (site).

Use this guide to run the example, or to follow the same steps and build the app yourself from scratch.

---

## Table of Contents

1. [What This App Does](#what-this-app-does)
2. [Features](#features)
3. [Architecture](#architecture)
4. [Project Structure](#project-structure)
5. [Prerequisites](#prerequisites)
6. [Quick Start (run this example)](#quick-start-run-this-example)
7. [Build This App Yourself](#build-this-app-yourself-step-by-step)
8. [Connect Wix Skills](#connect-wix-skills)
9. [Connect Wix MCP](#connect-wix-mcp)
10. [Manifest and Auto Panels](#manifest-and-auto-panels)
11. [Data Model](#data-model)
12. [Extensions in This App](#extensions-in-this-app)
13. [Manual Steps After Install](#manual-steps-after-install)
14. [CLI Commands Reference](#cli-commands-reference)
15. [Resources](#resources)

---

## What This App Does

Image Carousel gives site owners a complete solution for showing rotating image slides on their website. From the **Gallery Manager** dashboard page they create carousels, add items (image, title, description, and an optional call-to-action button), reorder them, and choose whether a carousel autoplays and how many seconds each image stays on screen. On the site, an **Editor React Component** renders the selected carousel with swipe, keyboard, and autoplay support. The component's design is editable in the editor through auto-generated panels, and a custom **Carousel settings** panel lets the owner pick which carousel to display, so the same component can show a different carousel in each place on the site.

The dashboard and the site component read and write the same CMS collections, so any change made in the dashboard is reflected on the site.

## Features

- **Multiple carousels** — Create named carousels and choose which one each component instance shows
- **Carousel items with call-to-action** — Each item has an image, title, description, button text, and button URL
- **Ordering** — Items are sorted by a `sortOrder` number and can be moved up or down
- **Active / inactive control** — Only active carousels and active items are served to the live site
- **Autoplay settings** — Per-carousel autoplay toggle and interval (seconds)
- **Preview in the dashboard** — Preview a carousel while editing it
- **Accessible, touch-friendly UI** — Keyboard navigation, swipe gestures, and `prefers-reduced-motion` support
- **Safe links** — Only `http(s)`, `mailto`, `tel`, and relative button URLs are rendered
- **Auto panels + custom panel** — Design controls are generated from the manifest; carousel selection uses a custom settings panel

---

## Architecture

1. **Data layer** — Two scoped CMS collections (`carousels`, `carousel-items`) defined in `src/extensions/backend/data-collections/`. Collection IDs use the format `<app-namespace>/carousels` and `<app-namespace>/carousel-items`. Items point to their carousel with a `REFERENCE` field.

2. **API layer** — HTTP route files under `src/api/` use the Wix Data API (`@wix/data`) for CRUD and for the public slides endpoint. Dashboard-facing routes check that the caller is a signed-in dashboard user; the public `carousels/[id]/slides` route only returns active content. Shared helpers live in `src/lib/cms.ts`.

3. **Presentation layer** — A dashboard page and two modals (Wix Design System), the site Editor React Component, and its Editor settings panel.

---

## Project Structure

```
image-carousel/
├── .cursor/mcp.json         # Wix MCP config for Cursor (commit this for your team)
├── package.json             # Dependencies and scripts
├── wix.config.mjs           # App ID, namespace, code identifier (you must configure this)
├── src/
│   ├── extensions.ts        # Registers all extensions with the Wix app builder
│   ├── api/                 # HTTP endpoints (carousels, items, slides, ordering)
│   ├── lib/                 # Server helpers (CMS access, image URLs, shared types)
│   └── extensions/
│       ├── backend/data-collections/            # CMS schemas + extension registration
│       ├── dashboard/pages/my-page/             # Gallery Manager dashboard UI
│       ├── dashboard/modals/carousel-form/      # Create / edit carousel modal
│       ├── dashboard/modals/confirm-delete/     # Delete confirmation modal
│       ├── dashboard/shared/                    # API client, types, validation, modal contract
│       └── site/components/image-carousel/      # Editor React Component + settings panel
│           ├── image-carousel.tsx               # Main React component
│           ├── image-carousel.module.css        # Component styles
│           ├── image-carousel.props.ts          # Component props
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
| **Wix app** | You need an App ID, a namespace, and a code identifier (see Quick Start) |
| **Dev site** | A **Wix Harmony** or **Wix Studio Two** site — Editor React Components are currently supported only on these |
| **AI editor (optional)** | [Cursor](https://cursor.com/), Claude Code, or Gemini with MCP support |

---

## Quick Start (run this example)

This repo ships with **placeholders** instead of real IDs, so no credentials or account-specific values are committed. Before running the app, you replace three values with your own.

### Step 1 — Get your App ID, namespace, and code identifier

The easiest way is to let the Wix CLI create an app for you:

```bash
npm create @wix/app@latest
```

Choose **Create a new Wix app**, pick the **Basic** template, and name your app. When asked, choose a **namespace** and a **code identifier**.

> Both the namespace and the code identifier **cannot be changed later**, so choose them carefully.
>
> - The **namespace** becomes part of the unique IDs of your app's resources, like CMS collections (for example `<namespace>/carousels`).
> - The **code identifier** is used to reference your app in code, like the type of the Editor React Component (`<code-identifier>.ImageCarousel`).

Then open the generated `wix.config.mjs` and note the three values: `appId`, `namespace`, and `codeIdentifier`. You can discard the generated project afterwards.

You can also create the app in [Wix Dev Center](https://manage.wix.com/studio/custom-apps/): click **Create New App**, copy the **App ID** (and from **⋮ → View ID & keys**, the **Namespace**), and pick a code identifier.

### Step 2 — Clone and install

```bash
git clone https://github.com/wix/cli-examples.git
cd "cli-examples/Wix CLI for Apps - Image carousel"
npm install
```

### Step 3 — Replace the placeholders

Replace the three placeholders with your values. Each value is used in more than one file, and they must match:

| Placeholder | Your value | Where to set it |
| --- | --- | --- |
| `<YOUR_APP_ID>` | App ID | `wix.config.mjs` → `appId` |
| `<YOUR_APP_NAMESPACE>` | Namespace | `wix.config.mjs` → `namespace`<br>`src/lib/cms.ts` → `NAMESPACE` |
| `<YOUR_CODE_IDENTIFIER>` | Code identifier | `wix.config.mjs` → `codeIdentifier`<br>`src/extensions/site/components/image-carousel/image-carousel.extension.ts` → `type` |

**`wix.config.mjs`**

```js
const appId = '<YOUR_APP_ID>';

export default defineWixConfig({
  flows: [
    customExtensions({
      appId,
      projectId: 'image-carousel',
      namespace: '<YOUR_APP_NAMESPACE>',
      codeIdentifier: '<YOUR_CODE_IDENTIFIER>',
    }),
    zeroConfig({ appId }),
  ],
});
```

**`src/lib/cms.ts`** — the server code builds collection IDs from the namespace:

```ts
const NAMESPACE = '<YOUR_APP_NAMESPACE>';
```

**`src/extensions/site/components/image-carousel/image-carousel.extension.ts`** — the component type is prefixed with the code identifier:

```ts
type: '<YOUR_CODE_IDENTIFIER>.ImageCarousel',
```

For example, with the code identifier `my_carousel_app`, the type is `my_carousel_app.ImageCarousel`.

### Step 4 — Log in to the Wix CLI

```bash
npx wix login
npx wix whoami
```

### Step 5 — Release once, so the CMS collections exist

Changes to CMS collection schemas (unlike changes to dashboard code) **require a new app version**. The first time you run this example, build and release the app so the `carousels` and `carousel-items` collections are created on your dev site:

```bash
npm run build
npm run release
```

Since this is your app's first release, a **major** version is created automatically. You can add an optional comment.

### Step 6 — Start local development

```bash
npm run dev
```

This runs `wix app dev`. The first time, connect the app to a **development site**: use an existing one or create a new **Wix Harmony** site (start with a blank site, name it, and click **Create Dev Site**). When it appears in the list, select it and click **Test App**.

The CLI prints links to your dev site's dashboard, editor, and live site. Changes to dashboard code appear right away while `wix app dev` is running; depending on the extension, you may need to refresh the page or take additional steps.

> Select a **Harmony** (or Studio Two) site. Editor React Components are not supported on other site types.

If the dev site has an older version of the app, update the app on the site to get the latest collections.

### Step 7 — Try it out

1. Open the dev site's dashboard → **Gallery Manager** → create a carousel and add items.
2. Open the dev site's editor → add the **Image Carousel** component → open its **Settings** → choose your carousel.
3. Preview the site.

### Step 8 — Release (when ready)

```bash
npm run build
npm run release
```

Follow the release steps: add an optional comment and choose the version type. **Major** releases require users to update the app manually; **minor** releases are applied automatically for users on the latest major version.

> **Never commit secrets.** `wix app env` / `wix app dev` may create `.env.local` with your app's client credentials. It is already listed in `.gitignore` — keep it that way.

---

## Build This App Yourself (Step by Step)

This is the path used to build this example with the Wix CLI for Apps. Each step depends on the previous one. In several steps you can use an AI coding assistant with [Wix MCP](#connect-wix-mcp) enabled.

### Step 1 — Create the project

```bash
npm create @wix/app@latest
```

1. Select **Create a new Wix app** and choose the **Basic** template, so you build everything yourself.
2. Name the app **Image Carousel** and give the project folder the same name.
3. When asked whether to configure **Wix MCP** for your IDE, say yes — it gives your AI coding assistant access to Wix tools and documentation. Select your IDE and continue.
4. Choose a **namespace** and a **code identifier**. Both are permanent. The namespace becomes part of your resources' unique IDs (like CMS collections); the code identifier is used to reference your app in code.

### Step 2 — Explore the generated project

Open the project in your IDE:

- `package.json` — dependencies and scripts
- `wix.config.mjs` — connects your local project to your Wix app
- `src/extensions/` — your app's extensions
- `src/extensions.ts` — registers the extensions
- The Basic template includes a dashboard page called **My Page**

### Step 3 — Run the app and connect a dev site

```bash
npx wix app dev
```

The first time, connect the app to a development site. Create a new **Wix Harmony** site (Editor React Components are currently supported in Wix Harmony and Wix Studio Two), start with a blank site, name it, click **Create Dev Site**, then select it and click **Test App**. The CLI gives you links to the dev site's dashboard, editor, and live site.

Open the dashboard to see **My Page**. To see how live updates work, rename the page to **Gallery Manager**:

1. Update the page title in `my-page.tsx`.
2. Update the title in `my-page.extension.ts` — this controls how the page appears in the dashboard navigation.

Save, return to the dashboard, and the change appears right away as long as the local dev environment is running.

### Step 4 — Create the CMS collections

Use the CLI's `generate` command to add extensions:

```bash
npx wix app generate
```

**Carousels collection**

1. Under **Backend**, select **Data Collection** and name it `Carousels`.
2. The CLI generates two files — one that registers the collection and one that defines its schema — and updates `src/extensions.ts` automatically.
3. In the collection definition file:
   - `idSuffix` helps form the collection's unique ID; `displayName` is the name shown in the CMS.
   - In `fields`, define `title`, `isActive`, `autoplay`, and `interval`.
   - In `dataPermissions`, allow **anyone** to read carousels (they are shown to site visitors), and restrict insert, update, and remove to **CMS editors**.
   - Add an index on the `title` field to improve query performance.

**Carousel Items collection**

1. Run `generate` again and create a collection called `Carousel Items`.
2. Update `displayName` and define the fields: `title`, `image`, `description`, `buttonText`, `buttonUrl`, `sortOrder`, and `isActive`.
3. Connect each item to its carousel with a **Reference** field:
   - Import `collectionIdSuffix` from the Carousels collection file at the top of the file.
   - Add a field `Carousel` with type `REFERENCE`, and set `referenceOptions.referencedCollectionId` to the imported suffix.
   - This lets you choose which carousel each item belongs to directly in the CMS.
4. As before, allow anyone to read the collection.

Leave both collections empty (`initialData: []`) — you'll create the data through the dashboard.

### Step 5 — Build and release the collections

Unlike dashboard changes, **changes to CMS collection schemas require a new app version**. Build first, then release:

```bash
npx wix app build
npx wix app release
```

Since this is the first release, a major version is created automatically. Add a comment if you like, then update the app on your dev site and open the site's **CMS** — you'll see **Carousel Items** and **Carousels** with all the fields you defined.

### Step 6 — Build the dashboard UI (with mock data first)

Site owners should be able to create, edit, and delete carousels and choose which ones are active. Each carousel has its own items, a preview, and autoplay settings (including how many seconds each image stays on screen).

Build the UI directly in the existing dashboard page. For this example, an AI coding assistant did the work — prompt it to use **Wix MCP** and the **Wix Design System**, and to use **mock data** for now, so you can connect the CMS once you're happy with the UI.

The generated code has components for the carousel details, the carousel list, and the preview, plus a mock data file with sample carousels and items. Open the dev site's dashboard to try the list, the item form, the carousel settings, and the preview.

### Step 7 — Connect the dashboard to the CMS

1. Install the Wix Data package:
   ```bash
   npm install @wix/data
   ```
2. Create your first backend HTTP endpoint. You can use `generate`, or create it manually: add an `api` folder inside `src` with a file called `carousels.ts`. Start with a `GET` handler that uses the Wix Data API to retrieve the carousels and their items:
   ```typescript
   import { items } from '@wix/data';

   await items.query(CAROUSEL_ITEMS).ascending('sortOrder').find();
   ```
3. In the `carousel-service` file, replace the mock data fetching with real API calls using `fetchWithAuth`, which handles authentication:
   ```typescript
   import { httpClient } from '@wix/essentials';

   await httpClient.fetchWithAuth(`${origin}${basePath}carousels`);
   ```
4. The dashboard is now empty, because the collections have no data. Ask your AI agent to connect the remaining functionality — create, update, delete, ordering, and the carousel settings — and to remove the mock data.

The routes in this example:

| Route | Methods | Purpose |
| --- | --- | --- |
| `/carousels` | GET, POST | List all carousels with their items; create a carousel |
| `/carousels/[id]` | PATCH, DELETE | Update a carousel; delete it together with its items |
| `/carousels/[id]/items` | POST | Add an item to a carousel |
| `/carousels/[id]/order` | PUT | Reorder items |
| `/carousels/[id]/slides` | GET | **Public** — display settings and active items for the site component |
| `/carousel-items/[id]` | PATCH, DELETE | Update or delete a single item |

### Step 8 — Try the dashboard

1. Create a carousel, for example **Dogs for Adoption**, with autoplay enabled and a 3-second interval.
2. Add items: upload a photo, enter the details, and add a button with its link (for example, an adoption link). Add a second item so the carousel has more than one.
3. Check the items, carousel settings, and preview.
4. Open the site's **CMS** collections to confirm the new carousel and items were saved.

### Step 9 — Create the Editor React Component

Now build the carousel that site visitors see. Run `generate` again and, this time, under **Site**, select **Editor React Component**:

```bash
npx wix app generate
```

1. Give the component a name and a description, and confirm installation of the required dependencies.
2. With Editor React Components you build the widget in React, and the editor **generates the settings panels automatically** from the component's manifest. (Supported only on Wix Harmony and Wix Studio Two.)
3. The CLI generates several files: the extension configuration, CSS styles, component props, and the React component.
4. Use your AI coding assistant to build the carousel: ask for a **responsive** image carousel that **matches the preview in the dashboard** and lets site owners **choose which carousel to display through the component's settings**. The component retrieves the selected carousel's items and settings from the CMS collections (through the public `/carousels/[id]/slides` endpoint).
5. Regenerate the manifest after structural changes (see [Manifest and Auto Panels](#manifest-and-auto-panels)).

### Step 10 — Try it in the editor

1. Open the dev site's **editor**. The component appears on the page but is empty, because no carousel is selected.
2. Open the component's **Settings** and select **Dogs for Adoption**. You can use the same component in different places on the site, each showing a different carousel.
3. Back in the dashboard, add a new item (name, image, description, and button).
4. Preview the site again — the new item shows in the carousel. The dashboard and the component use the same CMS collections, so dashboard changes are reflected on the site.

### Step 11 — Build and release

```bash
npx wix app build
npx wix app release
```

Follow the release steps: add an optional comment and choose the version type. **Major** releases require users to manually update the app; **minor** releases are applied automatically for users on the latest major version. Confirm the release — you've built an Image Carousel app with a custom dashboard, an Editor React Component, CMS collections, and backend functionality.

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

The [Wix MCP](https://dev.wix.com/docs/sdk/articles/use-the-wix-mcp/about-the-wix-mcp) (Model Context Protocol) server gives AI assistants access to Wix documentation search, SDK references, and (with auth) live site APIs. We highly recommend enabling it.

When you create an app with `npm create @wix/app@latest`, the CLI offers to configure Wix MCP for your IDE. This repo also includes a Cursor config at `.cursor/mcp.json`. To connect manually:

1. Open **Cursor Settings → Tools & MCP** and add the Wix MCP from the MCP library, or use the config in `.cursor/mcp.json`.
2. Restart Cursor after saving changes.

See [About the Wix MCP](https://dev.wix.com/docs/sdk/articles/use-the-wix-mcp/about-the-wix-mcp) for other editors and auth options.

---

## Manifest and Auto Panels

The manifest (in `image-carousel.generated.ts`) declares what site owners can customize. The CLI generates this file from your React component — you should not edit it by hand.

After any change to component structure, props, or CSS class selectors, regenerate it so the editor stays in sync:

```bash
npx wix app build
npx wix app generate manifest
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
| `autoplay` | BOOLEAN | Auto-advance items |
| `interval` | NUMBER | Seconds between items (min 1) |

### Collection: `carousel-items`

| Field | Type | Notes |
| --- | --- | --- |
| `carousel` | REFERENCE → carousels | Parent carousel |
| `title` | TEXT | Display field |
| `image` | IMAGE | Item image |
| `description` | TEXT | Item description |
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
| Data Collections | `backend/data-collections/` | Creates `carousels` and `carousel-items` |
| Dashboard Page | `dashboard/pages/my-page/` | Gallery Manager admin UI |
| Dashboard Modal | `dashboard/modals/carousel-form/` | Create / edit a carousel |
| Dashboard Modal | `dashboard/modals/confirm-delete/` | Delete confirmation |
| Editor React Component | `site/components/image-carousel/` | The carousel on the site, with auto panels |
| Editor Component Panel | `site/components/image-carousel/panel.*` | Custom settings panel to pick a carousel |

---

## Manual Steps After Install

After deploying or previewing the app on a Harmony site:

1. **Install the app** on a Harmony site (via the dev site, preview link, or App Market).
2. **Open the app dashboard** → **Gallery Manager** → create at least one carousel with active items.
3. **In the editor**, add the **Image Carousel** component to a page.
4. **Open the component's Settings** → select a carousel.
5. **Preview or publish** the site to see the live carousel.

---

## CLI Commands Reference

| Command | Description |
| --- | --- |
| `npm create @wix/app@latest` | Create a new Wix app |
| `npm run dev` / `npx wix app dev` | Start local development against a dev site |
| `npm run build` / `npx wix app build` | Build the app |
| `npm run typecheck` | Type-check the project (`tsc --noEmit`) |
| `npm run preview` | Deploy preview version for testing on a site |
| `npm run release` / `npx wix app release` | Release a new app version |
| `npx wix app generate` | Scaffold a new extension |
| `npx wix app generate manifest` | Regenerate the Editor React Component manifest |
| `npx wix login` | Authenticate CLI with your Wix account |
| `npx wix whoami` | Show logged-in account |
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
