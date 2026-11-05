-- Inside Rex (and not tmux) vim-tmux-navigator has nothing to hand off to, so
-- move within nvim's splits and fall through to `rex focus` at the edge.
-- Rex passes ctrl+h/j/k/l straight to nvim; see ~/.config/rex/init.lua.
local in_rex = vim.env.REX_BLOCK ~= nil and vim.env.TMUX == nil

local function nav(tmux_cmd, wincmd, rex_dir)
  return function()
    if not in_rex then
      return vim.cmd(tmux_cmd)
    end
    local win = vim.api.nvim_get_current_win()
    vim.cmd("wincmd " .. wincmd)
    if vim.api.nvim_get_current_win() == win then
      vim.system({ "rex", "focus", rex_dir, "-s", vim.env.REX_SESSION })
    end
  end
end

return {
  "christoomey/vim-tmux-navigator",
  -- Without this the plugin remaps <C-hjkl> over the keys below on first load.
  init = function()
    vim.g.tmux_navigator_no_mappings = 1
  end,
  cmd = {
    "TmuxNavigateLeft",
    "TmuxNavigateDown",
    "TmuxNavigateUp",
    "TmuxNavigateRight",
    "TmuxNavigatePrevious",
  },
  keys = {
    { "<C-h>", nav("TmuxNavigateLeft", "h", "left"), desc = "Navigate Left" },
    { "<C-j>", nav("TmuxNavigateDown", "j", "down"), desc = "Navigate Down" },
    { "<C-k>", nav("TmuxNavigateUp", "k", "up"), desc = "Navigate Up" },
    { "<C-l>", nav("TmuxNavigateRight", "l", "right"), desc = "Navigate Right" },
    { "<C-\\>", "<cmd>TmuxNavigatePrevious<cr>", desc = "Navigate Previous" },
  },
}
