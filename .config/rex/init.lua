-- Vim-style pane focus (ctrl+h/j/k/l) that stays out of nvim's way.
-- When the focused pane runs nvim/vim the key is passed through to it
-- (return false); nvim hands off to Rex itself at its edge splits, see
-- ~/.config/nvim/lua/plugins/tmux.lua. Otherwise Rex moves pane focus.
-- shortcuts.json in the app's settings layer outranks this file, so it must
-- not bind ctrl+h/j/k/l.
local TERM = "com.superlogical.terminal"
local dirs = { h = "left", j = "down", k = "up", l = "right" }

local function in_vim(ctx)
  local p = rex.block.call(TERM, "process", { block_id = ctx.block_id })
  local name = p and p.foreground and p.foreground.name or ""
  return name == "nvim" or name == "vim"
end

-- ctrl+f zooms the pane. nvim keeps it (Snacks picker preview scroll); nvim
-- zooms itself in normal mode, see the noice spec in ~/.config/nvim/lua/plugins/overides.lua.
rex.bind("ctrl+f", function(ctx)
  if in_vim(ctx) then return false end
  rex.session.zoom_block{ block_id = ctx.block_id }
  return true
end)

for key, dir in pairs(dirs) do
  rex.bind("ctrl+" .. key, function(ctx)
    if in_vim(ctx) then return false end
    rex.session.focus_direction{ direction = dir }
    return true
  end)
end
