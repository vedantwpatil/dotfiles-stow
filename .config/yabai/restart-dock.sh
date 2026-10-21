#!/bin/sh
# WORKAROUND (macOS 27): Dock's "Switch to Desktop N" list goes stale after the
# display that owns the spaces is removed and re-added (dock/undock, wake from
# clamshell). Option+1/2 keep working, Option+3-5 do nothing until Dock restarts.
# Registered from yabairc on display_added/display_removed. See
# docs/roadmap.md "Dock desktop list stale after display change" for the
# removal condition.
#
# Events arrive in bursts, so each invocation writes its pid to a token file,
# waits for the burst to settle, and only the newest invocation restarts Dock.
tok="${TMPDIR:-/tmp}/yabai-dock-restart.token"
echo $$ > "$tok"
sleep 3
[ "$(cat "$tok")" = "$$" ] && killall Dock
