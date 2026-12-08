# Wix CLI Examples

Example apps built with the [Wix CLI for Apps](https://dev.wix.com/docs/wix-cli). Each folder is a complete, standalone app with its own README that explains what it does, how to run it, and how to build it yourself.

## Examples

| Example | What it shows | Extensions |
| --- | --- | --- |
| [CLI App - Calculator Form](./CLI%20App%20-%20Calculator%20Form) | A calculator form widget whose labels, fields and styling are editable in the editor through auto panels | Editor React Component |
| [CLI App - FAQ manager](./CLI%20App%20-%20FAQ%20manager) | Create and manage FAQ sets from the dashboard and show them on the site as an accordion | Data collections, dashboard page, site widget, API routes |
| [Wix CLI for Apps - Image carousel](./Wix%20CLI%20for%20Apps%20-%20Image%20carousel) | Manage image carousels from the dashboard and display them on the site, with a settings panel to pick the carousel | Data collections, dashboard page and modals, Editor React Component, API routes |

## Getting started

```bash
git clone https://github.com/wix/cli-examples.git
cd "cli-examples/<example folder>"
npm install
```

Then follow the **Quick Start** in that example's README. You'll need to replace the placeholders in the Wix config (such as `<YOUR_APP_ID>` and `<YOUR_APP_NAMESPACE>`) with your own values.

## Prerequisites

- Node.js v20+ and npm
- A [Wix account](https://www.wix.com/)
- A Wix app (App ID, and a namespace where the example uses data collections)
- A **Wix Harmony** or **Wix Studio Two** dev site for examples that use Editor React Components

## Resources

- [Wix CLI documentation](https://dev.wix.com/docs/wix-cli)
- [Wix Skills](https://github.com/wix/skills)
- [About the Wix MCP](https://dev.wix.com/docs/sdk/articles/use-the-wix-mcp/about-the-wix-mcp)
