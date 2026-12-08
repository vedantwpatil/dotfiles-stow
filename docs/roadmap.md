# Roadmap / decision log

## sketchybar cleanup (2026-11-16)

- **Window-state indicator was dead.** `plugins/yabai.sh` (tiled / fullscreen
  zoom / parent zoom / float / stack icon) only runs on the custom
  `window_focus` event, which nothing ever triggered. Fixed: `yabairc` has
  `window_focused` and `space_changed` signals that run
  `sketchybar --trigger window_focus`, and `alt - f` in `skhdrc` triggers it
  after toggling. `alt - t` (float) does not trigger it yet, so that icon
  updates on the next focus change. Parent zoom and stack have no skhd
  binding, so those two states are unreachable.
- **Float icon was invisible:** `$MAGENTA` was commented out in `colors.sh`
  (Catppuccin leftover). Now defined.
- **`colors.sh` migrated to the full Kanagawa Paper Ink palette** (upstream
  `thesimonho/kanagawa-paper.nvim`, `extras/tailwind/kanagawa-paper-ink.css`)
  under `INK_*` names; the Catppuccin Mocha block and Catppuccin-named
  aliases are gone. Generic names the scripts use (`BLUE`, `GREEN`, ...)
  map onto it. Visible changes: `BLUE` is now `#658594` (was dragonBlue2
  `#859fac`), `BACKGROUND_2` is `INK_DIVIDER` `#625e5a` (was `#54546D`).
- **Removed:** the rift sketchybar variants (`items/spaces-rift.sh`,
  `items/layout-rift.sh`, `plugins/space-rift.sh`, `plugins/layout-rift.sh`),
  the unsourced stats suite (`plugins/stats/`, `items/cpu.sh`), and the C
  `helper/` (it only fed the cpu items, yet was compiled and launched on every
  reload). System stats now come from Vorssaint's System monitor. Recover
  anything from git history.
- **`yabairc`:** removed duplicate `window_opacity`, `window_opacity_duration`
  and `window_animation_duration` lines. Opacity / shadow / animation settings
  still need the scripting addition (disabled, see below), so they are inert.
- **Still open:** `shift + alt - n` is bound twice in `skhdrc` (new space vs
  window to next display). `.config/rift/`, the Brewfile entry and the rift
  binary are untouched. The 5 `GIT_*` icons in `icons.sh` are unused.

## macOS 27: Option+N workarounds, remove when fixed (2026-10-21)

Two independent macOS 27 (27.0.1) problems break the native Option+1-5
"Switch to Desktop N" shortcuts. Each has one workaround in
`.config/yabai/`; both are tagged `WORKAROUND (macOS 27)` so
`grep -rn "WORKAROUND (macOS 27)" ~/dotfiles/.config/yabai` lists everything
to undo. Details of the first are in the 2026-10-13 section below.

### 1. yabai scripting addition vs the macOS 27 Dock

- **Workaround:** `sudo yabai --load-sa` commented out in `yabairc`.
- **Cost:** `space --focus/--create`, `window --space` and the `space=5` rules
  do nothing (rc=0, no error). Switching spaces is native Option+N only.
- **Remove when:** a yabai release supports macOS 27
  (asmvik/yabai#2800). Then regenerate the sha256 in
  `/private/etc/sudoers.d/yabai`, uncomment `load-sa`, and confirm Option+1-5
  still switch desktops *before* keeping it. If they stop, revert.

### 2. Dock desktop list goes stale after a display change

- **Symptom:** after the display that owns spaces 1-5 is removed and re-added
  (undock/redock), Option+1 and Option+2 work, Option+3-5 do nothing. The
  symbolic hotkeys are intact; Dock's own list of switchable desktops is only
  partly rebuilt. Waiting or opening Mission Control does not help, only
  `killall Dock` does. yabai is not involved (same failure with it stopped).
- **Reproduced (2026-10-20):** a software display (`CGVirtualDisplay`) made the
  main display so macOS put spaces 1-5 on it and space 6 on the built-in, then
  killed and restarted it. Without the handler: broken 4/4, always
  `3MISS 5MISS 4MISS 2ok 5MISS 3MISS 1ok`. With the handler: fine 3/3 (Dock
  pid changed each time). Disabling the built-in while a second display stays
  up did *not* break it, so not every display change triggers this; why is
  unexplained. Same cause also seen with a lone display disabled and restored.
- **Workaround:** `restart-dock.sh`, registered in `yabairc` on yabai's
  `display_added` and `display_removed` signals. It waits 3 s after the last
  event (only the newest invocation survives) and runs `killall Dock`.
  `display_changed` is deliberately not hooked: it may also fire when focus
  moves between displays, which would restart Dock needlessly.
- **Cost / limits:** Dock flickers about a second after each display change
  and Mission Control state resets. Does nothing while yabai is not running.
  Manual recovery without it: `killall Dock`.
- **Remove when:** a macOS 27.x update fixes it. To test: comment out the two
  `signal --add` lines in `yabairc`, `yabai --restart-service`, undock/redock a
  few times, check Option+3-5 each time. If they always work, delete
  `restart-dock.sh` and the signal lines.
- **Open:** not yet confirmed on the physical MAG monitor, only on the virtual
  display with the same event shape. If Option+3-5 still die after a real
  dock, check `yabai -m signal --list`.

## Back to yabai (2026-10-13)

Rift trial ([rift.md](rift.md)) dropped: too buggy. yabai + skhd live again.

- `rift service stop` + `rift service uninstall`; removed
  `Library/LaunchAgents/git.acsandmann.rift.plist` from the repo (otherwise
  the stow hook re-links it and rift autostarts next login).
- `launchctl enable gui/$UID/com.asmvik.yabai` — the label had been left
  disabled, so `yabai --start-service` alone could not bootstrap it.
- `sketchybarrc` sources `spaces.sh` again; `spaces-rift.sh` /
  `layout-rift.sh` kept in the tree, unsourced. *(Resolved 2026-11-16: deleted,
  see [sketchybar cleanup](#sketchybar-cleanup-2026-11-16).)*
- Rift binary, `.config/rift/`, Brewfile entry untouched.

**Resolved in place (2026-10-16), kept for history:**
`/private/etc/sudoers.d/yabai` pins the sha256 of an older yabai binary, so
`sudo yabai --load-sa` in `yabairc` failed until regenerated. Do **not**
regenerate the hash and re-enable it on macOS 27: the yabai 7.1.25 payload
does not match the macOS 27 Dock, and once injected it silently breaks the
native Option+1-5 "Switch to Desktop" shortcuts until `killall Dock`.
`load-sa` is now commented out in `yabairc` (upstream asmvik/yabai#2800);
re-enable only after a yabai release that supports macOS 27. Cost of that:
`space --focus/--create`, `window --space` and the `space=5` rules do not
work. Native Option+N is unaffected by this (but see the 2026-10-21 section
above: display changes can still stale it).

## Stow auto-symlink hook (2026-07-30)

`.githooks/{post-commit,post-merge,post-checkout}` all run `stow -R -t ~ .`
so any new folder dropped into the repo gets symlinked into place without
a manual `stow .` afterward.

- Enabled via `git config core.hooksPath .githooks` (repo-local, **not**
  versioned by git itself — re-run that command after a fresh clone).
- `git restore --staged` also fires `post-checkout` (git implements it via
  the checkout machinery) — expected, harmless.
- Any config folder stow can't cleanly symlink (real file already exists
  at target, differs from repo) will abort the whole restow with a
  `WARNING! stowing . would cause conflicts` message. When that happens,
  either resolve the drift (see below) or add a `--ignore=/name$` line to
  `.stowrc` to exclude that one config until it's sorted.

## sketchybar: yabai vs aerospace drift (2026-07-30)

Found live `~/.config/sketchybar` had silently diverged from the repo:
live was still the original yabai-based config (byte-identical to commit
`58a0ba9`), while the repo had since moved through an aerospace-based
rewrite (commits `d1a66b4`..`b3d7b1e`) plus a Paper Ink color re-theme
(`eb6d6cb`). Decision: keep yabai (that's the WM actually in use), keep
the Paper Ink colors. Repo scripts reverted to the `58a0ba9` versions;
`colors.sh` kept at the Paper Ink palette. `~/.config/sketchybar` is now
a plain stow symlink into the repo again.

**Dropped in the process** (existed only in the aerospace-era repo, never
made it live, not reintroduced): `items/wifi.sh`, `plugins/wifi.sh`,
`plugins/wifi_click.sh`, `tests/test_space.sh`, a `.claude` sketchybar
subfolder. Nothing is lost — full content is still reachable via
`git show b3d7b1e:.config/sketchybar/<path>`.

**Open question:** was the aerospace rewrite an active migration-in-progress
or an abandoned experiment? If migrating to aerospace for real later,
those dropped files are the starting point to resurrect.
