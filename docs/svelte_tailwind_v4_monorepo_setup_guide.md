# Complete Svelte Monorepo Setup Guide (Vite + Tailwind v4 + Neovim + Prettier)

This guide documents the full, end-to-end process for establishing an NPM workspace monorepo containing individual Svelte projects (using standard Vite, without SvelteKit), fully configured with Tailwind v4, LazyVim LSP autocompletion (Tailwind & Svelte), and Prettier class sorting.

## Phase 1: Monorepo Foundation

**1. Root Setup**
Initialize your monorepo directory and configure NPM workspaces to track the `projects/` folder.

Create a root `package.json`:

```json
{
  "name": "my-svelte-portfolio",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "projects/*"
  ],
  "devDependencies": {
    "prettier": "^3.0.0",
    "prettier-plugin-svelte": "^4.1.1",
    "prettier-plugin-tailwindcss": "^0.6.5",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0"
  }
}
```

## Phase 2: Scaffolding a New Svelte Project

When adding a new project (e.g., `01-state-runes`), use Vite to scaffold a standard Svelte TypeScript application.

**1. Create the App**
From the monorepo root:

```bash
npm create vite@latest projects/01-state-runes -- --template svelte-ts
```

**2. Local Dependencies for LSPs**
Even though dependencies are hoisted to the root, both the **Tailwind v4 Language Server** and **Svelte Language Server** require their respective packages to be listed in the local sub-project's `package.json` to activate correctly.

```bash
npm install -D tailwindcss @tailwindcss/vite --workspace=01-state-runes
```

Ensure your `projects/01-state-runes/package.json` includes the necessary Svelte ecosystem dependencies under `devDependencies`:
*   `svelte`
*   `svelte-check`
*   `typescript`
*   `@sveltejs/vite-plugin-svelte`
*   `@tsconfig/svelte`

## Phase 3: Tailwind v4 & Svelte Integration

**1. Vite Configuration (`projects/01-state-runes/vite.config.ts`)**
Import and add both the Tailwind and Svelte Vite plugins to your configuration:

```typescript
import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    svelte(),
  ],
})
```

**2. The CSS Entry File (`projects/01-state-runes/src/app.css`)**
Use the raw Tailwind import. To prevent Neovim's Stylelint from throwing false errors, add the ignore comment. *Do not use `url("tailwindcss")`, as it breaks the Prettier parser.*

```css
/* stylelint-disable-next-line import-notation */
@import "tailwindcss";

/* Add project-specific @theme variables below if needed */
```

**3. Link CSS to the Module Graph (`projects/01-state-runes/src/main.ts`)**
Vite requires the CSS to be imported into the JavaScript tree. Add this to the top of your `main.ts` file:

```typescript
import './app.css';
```

## Phase 4: Neovim & LazyVim LSP Configuration

Both Svelte and Tailwind require specific handling in a monorepo environment to ensure they anchor to your sub-projects rather than the workspace root.

**1. LSP Configuration (`~/.config/nvim/lua/plugins/lsp.lua`)**
Configure both `svelte` and `tailwindcss` servers. For Tailwind v4, add the experimental config file path since `tailwind.config.js` no longer exists. 

```lua
return {
  "neovim/nvim-lspconfig",
  opts = {
    servers = {
      -- Svelte Language Server Configuration
      svelte = {
        keys = {
          { "<leader>co", "<cmd>SvelteAction<cr>", desc = "Svelte Action" },
        },
      },
      -- Tailwind v4 Language Server Configuration
      tailwindcss = {
        settings = {
          tailwindCSS = {
            experimental = {
              configFile = "src/app.css",
            },
          },
        },
      },
    },
  },
}
```

**2. Workspace Workflow Habit**
Always launch Neovim from **inside the sub-project directory** to ensure the LSPs (both Svelte and Tailwind) correctly anchor to the local `package.json`, `tsconfig.json`, and CSS file.

```bash
cd projects/01-state-runes
nvim .
```

## Phase 5: Prettier Auto-Formatting (Monorepo Method)

To get automatic Tailwind class sorting AND Svelte formatting on save (via LazyVim's `conform.nvim`) without breaking custom `@theme` variables across multiple projects, use the "Dummy Aggregator" method.

**1. The Dummy Aggregator (`.prettier-tailwind.css`)**
Create this file at the **root of your monorepo**. It will act as a single source of truth for the Prettier background daemon. Add new project paths here as you build them.

```css
@import "tailwindcss";
@import "./projects/01-state-runes/src/app.css";
/* @import "./projects/02-components/src/app.css"; (Add future projects here) */
```

**2. Global Prettier Config (`.prettierrc`)**
At the root of the monorepo, configure Prettier to use both plugins. 
*CRITICAL: The Svelte plugin MUST be listed before the Tailwind plugin.*

```json
{
  "plugins": ["prettier-plugin-svelte", "prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./.prettier-tailwind.css",
  "overrides": [
    {
      "files": "*.svelte",
      "options": {
        "parser": "svelte"
      }
    }
  ]
}
```

## Phase 6: Type Checking & Scripts

Use the Svelte CLI tools to ensure your components are strictly typed. In your local `projects/01-state-runes/package.json`, utilize the `check` script:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "check": "svelte-check --tsconfig ./tsconfig.app.json && tsc -p tsconfig.node.json"
}
```
Run `npm run check --workspace=01-state-runes` to validate your `.svelte` files.

## Phase 7: Troubleshooting & Cache Clearing

If Prettier starts sorting classes alphabetically, formatting fails, or if the LSP stops showing autocomplete menus:

1. **Clear Prettier Cache:** The `prettierd` daemon aggressively caches configs. Kill it from the terminal so it cold-starts on your next save:
   ```bash
   killall prettierd
   ```
2. **Reload Neovim Buffers:** Inside Neovim, run `:e` to reload the current file and force the `svelte` and `tailwindcss` language servers to re-attach.
3. **Verify Prettier Engine:** Run the Prettier CLI manually to see if it catches syntax errors:
   ```bash
   npx prettier --write ./projects/01-state-runes/src/index.html
   ```