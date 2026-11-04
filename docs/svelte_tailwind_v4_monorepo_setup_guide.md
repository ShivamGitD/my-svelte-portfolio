# Finalized Svelte Monorepo Setup Guide (Vite + Tailwind v4 + Neovim)

This guide documents the complete, working configuration for a Svelte + Tailwind v4 monorepo. It specifically addresses Neovim (LazyVim) integration, ensuring perfect LSP autocomplete, Prettier class sorting, and flawless auto-indentation when expanding HTML tags in `.svelte` files.

## Phase 1: Neovim Configuration (The Fixes)

To ensure your cursor indents perfectly when pressing `Enter` between tags (e.g., `<main>|</main>`), apply these specific LazyVim configurations.

### 1. Fix Tag Expansion (`~/.config/nvim/lua/plugins/autopairs.lua`)
Disable LazyVim's default basic pair plugin and use `nvim-autopairs` to natively handle the `Enter` (`<CR>`) key between tags.

```lua
return {
  { "mini.pairs", enabled = false },
  {
    "windwp/nvim-autopairs",
    event = "InsertEnter",
    opts = {
      map_cr = true, -- Natively handles splitting >< on Enter
    },
  },
}
```

### 2. Disable Buggy Treesitter Indent (`~/.config/nvim/lua/plugins/treesitter.lua`)
Treesitter fails to calculate indent depth inside Svelte HTML. We must disable it so Neovim can fall back to standard regex rules.

```lua
return {
  {
    "nvim-treesitter/nvim-treesitter",
    opts = function(_, opts)
      opts.indent = opts.indent or { enable = true }
      opts.indent.disable = opts.indent.disable or {}
      table.insert(opts.indent.disable, "svelte")
    end,
  },
}
```

### 3. Apply Native HTML Indent to Svelte (`~/.config/nvim/lua/config/autocmds.lua`)
Add this to the bottom of your autocmds file. This forces Neovim to use its built-in, rock-solid HTML indentation engine for Svelte files.

```lua
vim.api.nvim_create_autocmd("FileType", {
  pattern = "svelte",
  callback = function()
    -- Load Neovim's standard HTML indentation rules for Svelte files
    vim.cmd("runtime! indent/html.vim")
    if vim.fn.exists("*HtmlIndent") == 1 then
      vim.bo.indentexpr = "HtmlIndent()"
    end
  end,
})
```

### 4. Language Servers (`~/.config/nvim/lua/plugins/lsp.lua`)
Configure Tailwind v4's experimental CSS linking and add Emmet so standard HTML tags show up in autocomplete.

```lua
return {
  {
    "neovim/nvim-lspconfig",
    opts = {
      servers = {
        emmet_ls = {
          filetypes = { "html", "css", "svelte" },
        },
        tailwindcss = {
          settings = {
            tailwindCSS = {
              experimental = { configFile = "src/app.css" },
            },
          },
        },
      },
    },
  },
}
```

*(Note: Ensure you do **not** have hardcoded `cmp.setup()` functions inside your `init.lua` or `keymaps.lua`, as they will overwrite LazyVim's default behaviors and break the autopairs integration).*

---

## Phase 2: Monorepo & Project Foundation

**1. Root Package Setup**
Initialize your monorepo directory and configure NPM workspaces.

```json
{
  "name": "my-svelte-portfolio",
  "private": true,
  "workspaces": ["projects/*"],
  "devDependencies": {
    "prettier": "^3.0.0",
    "prettier-plugin-svelte": "^4.1.1",
    "prettier-plugin-tailwindcss": "^0.6.5"
  }
}
```

**2. Create a Sub-Project**
```bash
npm create vite@latest projects/01-state-runes -- --template svelte-ts
npm install -D tailwindcss @tailwindcss/vite --workspace=01-state-runes
```

---

## Phase 3: Tailwind v4 & Prettier Integration

**1. Vite Configuration (`projects/01-state-runes/vite.config.ts`)**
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

**2. Global Prettier Aggregator (`.prettier-tailwind.css`)**
Create this at the **root of your monorepo**. This tricks the Prettier Tailwind plugin into recognizing your custom v4 `@theme` variables across all workspaces.
```css
@import "tailwindcss";
@import "./projects/01-state-runes/src/app.css";
/* Import future project CSS files here */
```

**3. Global Prettier Config (`.prettierrc`)**
Create at the monorepo root. *Svelte plugin MUST precede Tailwind plugin.*
```json
{
  "plugins": ["prettier-plugin-svelte", "prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./.prettier-tailwind.css",
  "overrides": [
    { "files": "*.svelte", "options": { "parser": "svelte" } }
  ]
}
```

## Workflow Reminder
Always open Neovim from **inside the specific sub-project directory** (e.g., `cd projects/01-state-runes && nvim .`). This ensures the Svelte and Tailwind Language Servers attach to the correct local environment.