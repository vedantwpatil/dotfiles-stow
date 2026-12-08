-- Snacks centers each header line on its own and re-renders on resize, so rows
-- with different baked-in indents drift apart (and clip unevenly) as the window
-- narrows. Trim the indents, pad every row to one width so the block centers as
-- a unit, then shrink to fit: drop the Zs first, fall back to plain text last.
-- Snacks pads anything narrower than opts.width up to it, hence the max().
-- Right pane: scizor sprite is 30 cols wide, drawn 8 cols into its slot.
local SPRITE = { indent = 8, width = 30 }

local function logo(self)
  local width = vim.api.nvim_strwidth
  local rows = {}
  for line in vim.gsplit(self.opts.preset.header, "\n", { plain = true }) do
    if line:find("%S") then
      rows[#rows + 1] = vim.trim(line)
    end
  end
  local function block()
    local w = 0
    for _, r in ipairs(rows) do
      w = math.max(w, width(r))
    end
    local out = {}
    for i, r in ipairs(rows) do
      out[i] = r .. (" "):rep(w - width(r))
    end
    return table.concat(out, "\n"), w
  end
  local text, w = block()
  if math.max(w, self.opts.width) > self._size.width then
    for i, r in ipairs(rows) do
      rows[i] = r:gsub("%s+[Zz]$", "")
    end
    text, w = block()
  end
  if math.max(w, self.opts.width) > self._size.width then
    text, w = "LazyVim", 7
  end
  -- Snacks centers the pane slots (opts.width each), not what is drawn: the logo
  -- overhangs its slot and the sprite fills only part of the right one, so the
  -- visible block drifts left. Center the visible extent instead; with a single
  -- pane Snacks' own centering is already right.
  local slot, gap = self.opts.width, self.opts.pane_gap
  if math.floor((self._size.width + gap) / (slot + gap)) >= 2 then
    local overhang = w > slot and math.floor((w - slot) / 2) or 0
    local visible = overhang + slot + gap + SPRITE.indent + SPRITE.width
    self.opts.col = math.floor((self._size.width - visible) / 2) + overhang
  else
    self.opts.col = nil
  end
  return { header = text, padding = 2 }
end

return {
  {
    "neovim/nvim-lspconfig",
    opts = function(_, opts)
      opts.inlay_hints = vim.tbl_deep_extend("force", opts.inlay_hints or {}, { enabled = false })
      if vim.fn.has("mac") == 1 then
        local cuda_stubs = vim.fn.stdpath("config") .. "/cuda-stubs"
        opts.servers = opts.servers or {}
        opts.servers.clangd = vim.tbl_deep_extend("force", opts.servers.clangd or {}, {
          filetypes = { "c", "cpp", "objc", "objcpp", "proto" },
        })
        opts.servers.clangd_cuda = {
          mason = false,
          filetypes = { "cuda" },
          cmd = {
            "clangd",
            "--background-index",
            "--completion-style=detailed",
            "--function-arg-placeholders",
            "--fallback-style=llvm",
          },
          root_markers = { "compile_commands.json", "compile_flags.txt", ".clangd", ".git" },
          capabilities = { offsetEncoding = { "utf-16" } },
          init_options = {
            usePlaceholders = true,
            completeUnimported = true,
            clangdFileStatus = true,
            fallbackFlags = {
              "-xcuda",
              "--cuda-gpu-arch=sm_75",
              "-nocudalib",
              "-nocudainc",
              "-I" .. cuda_stubs,
              "-include",
              cuda_stubs .. "/cuda_runtime.h",
            },
          },
        }
      end
    end,
  },
  {
    "nvim-treesitter/nvim-treesitter",
    opts = { ensure_installed = { "cuda" } },
  },
  {
    -- LazyVim's lang.rust extra runs rust_analyzer through rustaceanvim,
    -- not plain nvim-lspconfig, so rust-analyzer settings go here
    "mrcjkb/rustaceanvim",
    opts = {
      server = {
        default_settings = {
          ["rust-analyzer"] = {
            cargo = { features = "all" },
            checkOnSave = { enable = true },
            check = { command = "clippy" },
            imports = { group = { enable = false } },
            completion = { postfix = { enable = false } },
          },
        },
      },
    },
  },
  { "akinsho/bufferline.nvim", enabled = false },
  { "folke/flash.nvim", enabled = false },
  {
    "lervag/vimtex",
    ft = { "tex", "bib" },
    init = function()
      vim.g.vimtex_compiler_method = "latexmk"
    end,
  },
  {
    "folke/noice.nvim",
    enabled = true,
    -- Noice owns <c-f> (LSP doc scroll) and re-sets it on load, so override it
    -- here. Doc scroll still wins when a popup is open; otherwise zoom the Rex
    -- pane (Rex hands ctrl+f to nvim, see ~/.config/rex/init.lua).
    keys = {
      {
        "<c-f>",
        function()
          if require("noice.lsp").scroll(4) then
            return
          end
          if vim.env.REX_BLOCK then
            vim.system({ "rex", "zoom" })
          else
            vim.cmd("normal! \6")
          end
        end,
        mode = "n",
        desc = "Scroll Forward / Zoom Rex pane",
      },
    },
  },
  {
    "nvim-neo-tree/neo-tree.nvim",
    enabled = false,
  },

  -- { "RRethy/vim-illuminate", enabled = false } }
  {
    "folke/snacks.nvim",
    opts = {
      dashboard = {
        sections = {
          logo,
          {
            section = "terminal",
            -- cmd = "pokemon=(scizor dragapult haxorus zekrom gene); pokemon-colorscripts -n ${pokemon[$RANDOM % ${#pokemon[@]} + 1]} --no-title; sleep .1",
            cmd = "pokemon-colorscripts -n scizor --no-title; sleep .1",
            random = 10,
            pane = 2,
            indent = SPRITE.indent,
            height = 30,
          },
          { section = "keys", gap = 1, padding = 1 },
          { section = "startup" },
        },
        preset = {
          header = [[
      ██╗      █████╗ ███████╗██╗    ██╗██╗    ██╗██╗███╗   ███╗          Z
      ██║     ██╔══██╗╚══███╔╝╚██╗  ██╔╝██║    ██║██║████╗ ████║      Z
      ██║     ███████║  ███╔╝  ╚████╔╝  ██║    ██║██║██╔████╔██║  z
      ██║     ██╔══██║ ███╔╝    ╚██╔╝   ╚██╗ ██╔╝ ██║██║╚██╔╝██║ z
      ███████╗██║  ██║███████╗   ██║     ╚████╔╝  ██║██║ ╚═╝ ██║
      ╚══════╝╚═╝  ╚═╝╚══════╝   ╚═╝      ╚═══╝   ╚═╝╚═╝     ╚═╝
          ]],
          -- stylua: ignore
          keys = {
            { icon = " ", key = "f", desc = "Find File",       action = ":lua LazyVim.pick()()" },
            { icon = " ", key = "n", desc = "New File",        action = ":ene | startinsert" },
            { icon = " ", key = "r", desc = "Recent Files",    action = ":lua LazyVim.pick('oldfiles')()" },
            { icon = " ", key = "g", desc = "Find Text",       action = ":lua LazyVim.pick('live_grep')()" },
            { icon = " ", key = "c", desc = "Config",          action = ":lua LazyVim.pick.config_files()()" },
            { icon = " ", key = "s", desc = "Restore Session", action = ':lua require("persistence").load()' },
            { icon = " ", key = "x", desc = "Lazy Extras",    action = ":LazyExtras" },
            { icon = "󰒲 ", key = "l", desc = "Lazy",           action = ":Lazy" },
            { icon = " ", key = "q", desc = "Quit",           action = ":qa" },
          },
        },
      },
      indent = { enabled = false },
      scope = { enabled = false },
      image = { enabled = true },
    },
  },

  {
    "nvim-lualine/lualine.nvim",
    enabled = true,
    opts = function(_, opts)
      -- Keep LazyVim's theme/loading logic, but override the visuals
      opts.options.theme = vim.g.neorex and "neorex" or "kanagawa-paper-ink"
      opts.options.component_separators = ""
      opts.options.section_separators = ""
      -- globalstatus = true is already handled by LazyVim by default

      opts.sections = {
        lualine_a = {
          {
            "mode",
            fmt = function(str)
              return str:sub(1, 1)
            end,
          },
        },
        lualine_b = {
          "branch",
          "diff",
        },
        lualine_c = {
          {
            "filename",
            path = 1,
            symbols = { modified = " ●", readonly = " [RO]", unnamed = "" },
          },
        },
        lualine_x = {
          {
            function()
              local reg = vim.fn.reg_recording()
              if reg == "" then
                return ""
              end
              return "󰑋 @" .. reg
            end,
          },
          "diagnostics",
        },
        lualine_y = { "filetype" },
        lualine_z = { "location" },
      }
    end,
  },

  {
    "mfussenegger/nvim-lint",
    opts = {
      linters = {
        ["markdownlint-cli2"] = {
          args = { "--disable", "MD013", "--" },
        },
        ["markdownlint"] = {
          args = { "--disable", "MD013", "--" },
        },
      },
    },
  },
}
