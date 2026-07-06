# Editor React Component Extension - Calculator Form Widget

A [Wix CLI](https://dev.wix.com/docs/wix-cli/guides/about-the-wix-cli) app that demonstrates an **Editor React Component** extension — a React-based site widget with auto-generated editor panels for [Wix Harmony](https://dev.wix.com/docs/build-apps/get-started/overview/about-wix-harmony-and-apps) and future platforms.

Site owners can add the **Calculator Form** component to a Harmony site, customize it through the auto-generated manifest, and use the widget to enter numeric values, tap **Calculate total**, and see the sum. All labels, field configuration, and styling are editable in the editor through **auto panels** — no custom settings panel code required.

Use this guide to explore the app, run it locally, connect AI tools (Wix Skills + Wix MCP), and rebuild the same pattern in your own Wix CLI project.

> **Video walkthrough:** [Create Editor React Component Extension](https://youtu.be/6wBiPGc0U3o) — a step-by-step tutorial that covers creating the app, generating the extension, building the widget with an AI agent, and testing on a Harmony site.

---

## Table of Contents

1. [What This App Does](#what-this-app-does)
2. [Features](#features)
3. [What Is an Editor React Component Extension?](#what-is-an-editor-react-component-extension)
4. [Project Structure](#project-structure)
5. [Prerequisites](#prerequisites)
6. [Quick Start](#quick-start)
7. [Connect Wix Skills](#connect-wix-skills)
8. [Connect Wix MCP](#connect-wix-mcp)
9. [Build This App Yourself](#build-this-app-yourself)
10. [Editor React Component Files](#editor-react-component-files)
11. [Manifest and Auto Panels](#manifest-and-auto-panels)
12. [Extensions in This App](#extensions-in-this-app)
13. [Manual Steps After Install](#manual-steps-after-install)
14. [CLI Commands Reference](#cli-commands-reference)
15. [Resources](#resources)

---

## What This App Does

This example app ships a single **Editor React Component** — a calculator form that:

- Shows a title and short description
- Renders a configurable list of numeric input fields
- Sums the values when the user submits the form
- Displays the total in a results view with a **Start over** button

Unlike a [custom element site widget](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/site-widgets/about-site-widget-extensions) (which requires you to build and maintain a settings panel), an Editor React Component declares what's editable in a **manifest**. Wix Harmony reads that manifest and builds matching [auto panels](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/auto-panels/about-auto-panels) for text, design, layout, and more.

---

## Features

- **Editor React Component** — React widget with a Harmony and future-platform editing experience
- **Auto panels** — Text, design, and layout controls generated from the manifest (no custom panel code)
- **Configurable fields** — `arrayItems` data type lets site owners add, remove, and label input fields
- **AI-ready** — Includes Wix Skills and Wix MCP configuration for building with coding agents

---

## What Is an Editor React Component Extension?

An [Editor React Component extension](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/about-editor-react-components) has two main parts:

| Part | Purpose |
|------|---------|
| **React component** | Your UI code — renders in Harmony and future platforms and on the live site |
| **Manifest** | Declares what's customizable (text, images, CSS, layout, elements) so the editor builds auto panels |

### How it works

1. You build the React component and add CSS class selectors to elements you want the editor to target.
2. The CLI **auto-generates** the manifest from your component (`my-calculator-form.generated.ts`).
3. You override installation, layout, and display settings in the hand-edited extension file (`my-calculator-form.extension.ts`).
4. When a site owner adds your component, Harmony reads the manifest, builds auto panels, and passes data changes as **props** and style changes as **CSS** on matching selectors.

```mermaid
graph TD
    subgraph Dev ["Your code"]
        A[React component] --- B[Manifest]
    end
    Dev --> C[Site owner installs app]
    C --> D[Harmony editor]
    subgraph Editor ["Harmony editor"]
        D --> E[Reads manifest → builds auto panels]
        E --> F{User edits}
        F -->|Data| G[Delivered as React props]
        F -->|Style| H[Applied via CSS selectors]
        G --> I[Component rerenders]
        H --> I
    end
```

### Important constraints

- **Harmony and future platforms only** — Editor React Components currently work only on [Wix Harmony](https://dev.wix.com/docs/build-apps/get-started/overview/about-wix-harmony-and-apps) sites. They are **not** supported on classic Wix Editor or Wix Studio sites, but support for future Wix platforms is planned.
- **Alpha feature** — Editor React Components are currently in alpha and may change.
- **No custom panels** — You configure everything through the manifest; you cannot ship your own React settings panel.
- **Manifest regeneration** — After manual changes to component structure or selectors, run `npm run build` and `npx wix generate manifest` so the auto-generated manifest stays in sync.

---

## Project Structure

```
calculator-form/
├── .agents/skills/          # Wix Skills — AI instructions for building Wix CLI extensions
├── .cursor/mcp.json         # Wix MCP config for Cursor (commit this for your team)
├── skills-lock.json         # Locked versions of installed Wix Skills
├── wix.config.json          # App ID, namespace, code identifier (you must configure this)
├── AGENTS.md                # Entry point for AI agents working in this repo
├── src/
│   ├── extensions.ts        # Registers all extensions with the Wix app builder
│   └── extensions/
│       ├── dashboard/pages/my-page/           # Placeholder dashboard page
│       └── site/components/my-calculator-form/  # Editor React Component
│           ├── my-calculator-form.tsx         # Main React component
│           ├── my-calculator-form.module.css  # Component styles
│           ├── my-calculator-form.generated.ts # Auto-generated manifest (do not edit)
│           ├── my-calculator-form.extension.ts # Extension config + manifest overrides
│           └── component.tsx                  # Wires component with default props
```

---

## Prerequisites

| Requirement | Details |
|-------------|---------|
| **Node.js** | v20+ (this project uses v22 — see `.nvmrc`) |
| **npm** | Comes with Node |
| **Wix account** | [Sign up](https://www.wix.com/) if needed |
| **Wix Dev Center app** | Create a custom app (see Quick Start) |
| **Harmony test site** | Editor React Components require a Harmony site for testing |
| **AI editor (optional)** | [Cursor](https://cursor.com/), Claude Code with Wix MCP and Skills |

---

## Quick Start

### Step 1 — Create a Wix app in Dev Center

1. Go to [Wix Dev Center](https://dev.wix.com/).
2. Click **Create New App** (or open an existing app).
3. Note your **App ID**.
4. During CLI setup (or in Dev Center), choose a **namespace** and **code identifier** — unique strings for your app. Once set, they cannot be changed.

### Step 2 — Clone and install

```bash
git clone https://github.com/wix/cli-examples.git
cd "cli-examples/CLI App - Calculator Form"
npm install
```

### Step 3 — Configure `wix.config.json`

Replace the placeholders with your Dev Center values:

```json
{
  "appId": "<YOUR_APP_ID>",
  "namespace": "<YOUR_APP_NAMESPACE>",
  "projectId": "calculator-form",
  "codeIdentifier": "<YOUR_CODE_IDENTIFIER>",
  "projectType": "App"
}
```

Also update the `type` field in `src/extensions/site/components/my-calculator-form/my-calculator-form.extension.ts` to match your code identifier:

```ts
type: '<YOUR_CODE_IDENTIFIER>.CalculatorForm',
```

### Step 4 — Log in to the Wix CLI

```bash
npx wix login
npx wix whoami
```

### Step 5 — Build and start local development

```bash
npm run build
npm run dev
```

`wix dev` starts the Astro dev server and connects to your Wix app for live testing.

> When prompted to choose a site, select a **Harmony** site. Editor React Components are not supported on other site types.

### Step 6 — Build and preview on a real site

```bash
npm run build
npm run preview
```

`wix preview` deploys a preview version you can install and test on a Harmony site.

### Step 7 — Release (when ready)

```bash
npm run release
```

---

## Connect Wix Skills

[Wix Skills](https://dev.wix.com/docs/api-reference/articles/ai-tools/about-wix-skills) are instruction files that teach AI coding assistants how to build Wix CLI extensions correctly — including Editor React Components, manifests, dashboard pages, and more.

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

When building the calculator widget with an AI agent, mention in your prompt that the agent should use **Wix MCP** and **Wix Skills** — especially the `wix-cli-site-component` skill and Editor React Component references in `wix-app`.

---

## Connect Wix MCP

The [Wix MCP](https://dev.wix.com/docs/api-reference/articles/ai-tools/about-the-wix-mcp) (Model Context Protocol) server gives AI assistants access to Wix documentation search, SDK references, and (with auth) live site APIs.

This repo includes a Cursor config at `.cursor/mcp.json`. To connect:

1. Open **Cursor Settings → Tools & MCP** and add the Wix MCP from the MCP library, or use the config in `.cursor/mcp.json`.
2. Restart Cursor after saving changes.

Useful MCP tools for this example:

| Tool | Use for |
|------|---------|
| `SearchBuildAppsDocumentation` | Editor React Component docs, manifest reference, auto panels |
| `SearchWixCLIDocumentation` | CLI commands (`generate`, `generate manifest`, `dev`, `build`) |
| `ReadFullDocsArticle` | Full documentation articles when search results need more detail |

See [About the Wix MCP](https://dev.wix.com/docs/api-reference/articles/ai-tools/about-the-wix-mcp) for other editors and auth options.

---

## Build This App Yourself

Follow this order to recreate the Calculator Form example from scratch. The [video tutorial](https://youtu.be/6wBiPGc0U3o) walks through the same workflow.

### Phase 1 — Project bootstrap

1. Create a new Wix CLI app:
   ```bash
   npm create @wix/app@latest
   ```
2. Choose **Basic App** template and name your app and project.
3. **Enable Wix MCP** when prompted (recommended for AI-assisted development).
4. Enter your **namespace** and **code identifier** (cannot be changed later).
5. Set `appId`, `namespace`, and `codeIdentifier` in `wix.config.json`.
6. Run `npx wix login`.
7. Connect Wix Skills and Wix MCP in your AI editor.

### Phase 2 — Generate the Editor React Component extension

```bash
npm run generate
```

1. Select **Editor React Component**.
2. Enter a component name (e.g. `Calculator Form`).
3. Choose a folder name (e.g. `my-calculator-form`).
4. Add a short description.
5. Approve dependency installation.

The CLI scaffolds files under `src/extensions/site/components/my-calculator-form/` and registers the extension in `src/extensions.ts`.

### Phase 3 — Build the React component

Describe the widget you want in a prompt to your AI agent. For this example:

- A title and short "what it does" description
- Several numeric input fields (configurable via manifest `arrayItems`)
- A submit button that calculates the sum
- A results view showing the total
- A **Start over** button to reset

**Prompt tip:** Ask the agent to use **Wix MCP** and **Wix Skills** for accurate Editor React Component patterns.

The agent should:

1. Implement `my-calculator-form.tsx` with React state for form values, view switching (`form` / `results`), and sum calculation.
2. Add CSS module classes that match manifest selectors (e.g. `.calculator-form`, `.title`, `.number-input`, `.submit-button`).
3. Export `defaultProps` for editor defaults.
4. Run `npm run build` and `npx wix generate manifest` so editor capabilities stay in sync.

> When using an AI agent with Wix Skills, these commands are usually run automatically. When editing manually, run them yourself after every structural change.

If you edit the component manually after generation:

```bash
npm run build
npx wix generate manifest
```

### Phase 4 — Configure the extension file

Edit `my-calculator-form.extension.ts` to set installation and layout behavior:

```ts
installation: {
  staticContainer: 'HOMEPAGE',
  initialSize: {
    width: { sizingType: LAYOUT.SIZING_TYPE.pixels, pixels: 360 },
    height: { sizingType: LAYOUT.SIZING_TYPE.content },
  },
},
editorElement: withEditorElementDefaults({
  ...editorElement,
  layout: {
    resizeDirection: LAYOUT.RESIZE_DIRECTION.horizontalAndVertical,
    contentResizeDirection: LAYOUT.CONTENT_RESIZE_DIRECTION.vertical,
  },
}, defaultProps),
```

- **`height: content`** — the component grows with its content (good for forms).
- **`resizeDirection: horizontalAndVertical`** — site owners can resize the widget in both axes.

### Phase 5 — Validate and test on Harmony

Before starting local development, make sure the manifest is up to date:

```bash
npm run build
npx wix generate manifest   # required when building manually
npm run dev
```

> **Manifest command:** If you built the component with an AI agent that follows Wix Skills, it typically runs `npm run build` and `npx wix generate manifest` for you as part of the workflow. If you edited the component manually, you must run both commands yourself in the terminal whenever you change component structure, props, or CSS selectors. Skipping `npx wix generate manifest` means the editor may not expose the correct auto panels.

1. Select a **Harmony** site when prompted.
2. Open the Harmony editor — the widget should appear on the page.
3. Test the calculator: enter numbers, calculate, start over.
4. Use auto panels to edit text labels, colors, and field configuration.

```bash
npm run preview   # deploy preview build to a test site
npm run release   # release when ready
```

---

## Editor React Component Files

| File | Editable? | Purpose |
|------|-----------|---------|
| `my-calculator-form.tsx` | Yes | Main React component — UI logic, state, props interface |
| `my-calculator-form.module.css` | Yes | Styles; class names must match manifest selectors |
| `component.tsx` | Rarely | Wires `withDefaults()` — scaffold file, avoid changing structure |
| `my-calculator-form.generated.ts` | **No** | Auto-generated manifest (`editorElement`). Overwritten on build/sync |
| `my-calculator-form.extension.ts` | Yes | Extension registration, installation config, manifest overrides |

### Component requirements

For Harmony to style and configure your component:

- Export a default function component.
- Accept `className` and `id` props; apply `className` to the root element.
- Add CSS class selectors to inner elements you want in the manifest (e.g. `.title`, `.submit-button`).
- Name data props to match manifest `data` keys (`title`, `fields`, `submitLabel`, etc.).
- Use `useStableId` from `@wix/react-component-utils` for accessible form field IDs.

### Key implementation details in this example

- **`fields` stability** — Harmony may pass a new `fields` array reference on every render. The component uses a serialized `fieldsKey` in `useEffect` dependencies so typing in inputs does not reset form state.
- **View switching** — `view` state toggles between the form and results sections using CSS visibility classes.
- **Internationalization** — `Intl.NumberFormat` formats the total for the visitor's locale.

---

## Manifest and Auto Panels

The manifest (in `my-calculator-form.generated.ts`) declares what site owners can customize. The CLI generates this file from your React component — you should not edit it by hand.

### Regenerating the manifest

After any change to component structure, props, or CSS class selectors, regenerate the manifest so the editor stays in sync:

```bash
npm run build
npx wix generate manifest
```

| Workflow | Who runs the manifest command? |
|----------|-------------------------------|
| **Building with an AI agent** | The agent (via Wix Skills) typically runs `npm run build` and `npx wix generate manifest` automatically as part of the build workflow |
| **Building manually** | **You** must run both commands in the terminal after every structural change — this step is easy to skip but should not be |

The manifest is what tells Harmony which editor capabilities (auto panels, design controls, text fields) are available for your component. If the generated file is out of date, site owners may not see the panels or styling options you expect.

Key sections for this calculator:

### Root `data` properties

| Property | Data type | Auto panel |
|----------|-----------|------------|
| `title` | `text` | Edit Text |
| `whatItDoes` | `text` | Edit Text |
| `fields` | `arrayItems` | Settings (add/remove/reorder fields) |
| `submitLabel` | `text` | Edit Text |
| `resultsHeading` | `text` | Edit Text |
| `totalLabel` | `text` | Edit Text |
| `startOverLabel` | `text` | Edit Text |
| `direction` | `direction` | Settings |
| `a11y` | `a11y` | Accessibility |

### `elements` (nested editor targets)

Each inner element with a CSS selector gets its own design controls:

- `.intro`, `.title`, `.what-it-does`
- `.field-label`, `.number-input` (with hover/focus/disabled states)
- `.submit-button`, `.results-heading`, `.total-label`, `.total-value`, `.start-over-button`

### `cssProperties` (root design)

Background, borders, padding, border radius, box shadow, and display — surfaced in the **Design** auto panel.

Learn more:

- [About Auto Panels](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/auto-panels/about-auto-panels)
- [About the Manifest](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/manifest-reference/about-the-manifest)
- [Runtime Props](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/manifest-reference/runtime-props)

---

## Extensions in This App

| Extension | File | Purpose |
|-----------|------|---------|
| Editor React Component | `site/components/my-calculator-form/` | Calculator form widget with auto panels |
| Dashboard Page | `dashboard/pages/my-page/` | Placeholder dashboard (not required for the calculator) |

The calculator feature only requires the **Editor React Component** extension. The dashboard page is optional scaffolding from the Basic App template.

---

## Manual Steps After Install

After deploying or previewing the app on a Harmony site:

1. **Install the app** on a Harmony site (via preview link or App Market).
2. **Open the Harmony editor** — the Calculator Form component is added to the homepage by default (`installation.staticContainer: 'HOMEPAGE'`).
3. **Customize** text, fields, and design using auto panels in the editor.
4. **Preview or publish** the site to test the live calculator experience.

---

## CLI Commands Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local dev server (`wix dev`) |
| `npm run build` | Build the app (`wix build`) |
| `npm run preview` | Deploy preview version for testing on a site |
| `npm run release` | Release a new app version |
| `npx wix login` | Authenticate CLI with your Wix account |
| `npx wix whoami` | Show logged-in account |
| `npx wix generate` | Scaffold a new extension |
| `npx wix generate manifest` | Regenerate auto-generated manifest after manual component changes |
| `wix skills update` | Update Wix Skills to latest version |
| `npx skills add wix/skills` | Add Wix Skills to a project |

---

## Resources

### Documentation

- [About Editor React Components](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/about-editor-react-components)
- [Add an Editor React Component with the CLI](https://dev.wix.com/docs/build-apps/develop-your-app/develop-an-app-with-the-cli/supported-extensions/site/editor-react-components/add-an-editor-react-component-extension-with-the-wix-cli)
- [About Auto Panels](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/auto-panels/about-auto-panels)
- [About the Manifest](https://dev.wix.com/docs/build-apps/develop-your-app/extensions/site-extensions/editor-react-components/manifest-reference/about-the-manifest)
- [About Wix Harmony and Apps](https://dev.wix.com/docs/build-apps/get-started/overview/about-wix-harmony-and-apps)
- [Wix CLI documentation](https://dev.wix.com/docs/wix-cli/guides/about-the-wix-cli)

### Video

- [Create Editor React Component Extension](https://youtu.be/6wBiPGc0U3o) — full workflow from app creation to release (Wix for Developers)

### AI tools

- [About Wix Skills](https://dev.wix.com/docs/api-reference/articles/ai-tools/about-wix-skills)
- [About the Wix MCP](https://dev.wix.com/docs/api-reference/articles/ai-tools/about-the-wix-mcp)
- [Wix Skills repository](https://github.com/wix/skills)

### Related example

- [CLI App - FAQ manager](../CLI%20App%20-%20FAQ%20manager/) — demonstrates data collections, API routes, dashboard UI, and a custom element site widget
