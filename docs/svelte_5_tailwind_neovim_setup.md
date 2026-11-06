# Svelte 5 + Tailwind Neovim Configuration Guide

This setup bypasses heavy Treesitter indentation and legacy Svelte plugins to maintain high performance on lower-end hardware, while perfectly handling HTML tag splitting and TypeScript bracket tracking.

## 1. The Custom Svelte Indent Engine
Because background parsers conflict with Svelte 5's mixed HTML/JS syntax, this ultra-lightweight Lua function manually calculates tab spaces based strictly on brackets and HTML tags, requiring zero extra processing power.

**File:** `~/.config/nvim/lua/config/autocmds.lua`
```lua
vim.api.nvim_create_autocmd("FileType", {
  pattern = "svelte",
  callback = function()
    -- Ultra-lightweight Svelte indent engine
    _G.SvelteSimpleIndent = function()
      local lnum = vim.v.lnum
      if lnum == 1 then return 0 end
      
      local prev_lnum = vim.fn.prevnonblank(lnum - 1)
      local prev_line = vim.fn.getline(prev_lnum)
      local cur_line = vim.fn.getline(lnum)
      local indent = vim.fn.indent(prev_lnum)
      local sw = vim.fn.shiftwidth()
      
      -- INCREASE indent if previous line ends with {, [, (
      if prev_line:match("[%{[(]%s*$") then
        indent = indent + sw
      -- INCREASE indent if previous line ends with an opening tag (ignore self-closing tags)
      elseif prev_line:match("<[a-zA-Z][^>]*>%s*$") and not prev_line:match("/>%s*$") then
        indent = indent + sw
      end
      
      -- DECREASE indent if current line starts with }, ], )
      if cur_line:match("^%s*[%}%)%]]") then
        indent = indent - sw
      -- DECREASE indent if current line starts with a closing tag
      elseif cur_line:match("^%s*</") then
        indent = indent - sw
      end
      
      return math.max(0, indent)
    end
    
    -- Apply the custom engine and disable the default smartindent
    vim.bo.indentexpr = "v:lua.SvelteSimpleIndent()"
    vim.bo.indentkeys = "0{,0},0),0],!^F,o,O,e,0=</"
    
    vim.bo.smartindent = false
    vim.bo.autoindent = true
  end,
})
```

## 2. Autocomplete Enter Key Override (`nvim-cmp`)
This prevents the `nvim-cmp` dropdown menu from hijacking the `Enter` key. It forces the menu to close immediately so the raw keystroke passes through to trigger newlines, `nvim-autopairs`, and the custom indent engine.

**File:** `~/.config/nvim/lua/plugins/cmp-fix.lua`
```lua
return {
  {
    "hrsh7th/nvim-cmp",
    opts = function(_, opts)
      local cmp = require("cmp")
      
      opts.mapping = vim.tbl_deep_extend("force", opts.mapping or {}, {
        -- When Enter is pressed, close the menu and pass the raw key down
        ["<CR>"] = cmp.mapping({
          i = function(fallback)
            if cmp.visible() then
              cmp.abort()
            end
            fallback()
          end,
        }),
        
        -- Use Ctrl+Y to actively accept the currently highlighted suggestion
        ["<C-y>"] = cmp.mapping.confirm({ select = true }),
      })
    end,
  },
}
```

## 3. Cleanup Checklist
To ensure no legacy plugins reactivate and flatten your indentation to column zero, confirm these files are **deleted** from your `~/.config/nvim/lua/plugins/` directory:
* `svelte-indent.lua`
* `treesitter.lua` (if it was solely used to disable Svelte indentation)
* `blink-test.lua` or `blink.lua` (since you are actively using `nvim-cmp`)

*(Note: Your existing `nvim-autopairs` configuration remains untouched, as it successfully handles the physical splitting of the tags).*