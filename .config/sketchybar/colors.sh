#!/bin/bash

# Kanagawa Paper Ink
# Upstream: https://github.com/thesimonho/kanagawa-paper.nvim
#           (extras/tailwind/kanagawa-paper-ink.css)
# Format: 0xAARRGGBB

# --- Base ---
export INK_BACKGROUND=0xff1F1F28
export INK_PANEL=0xff2A2A37
export INK_HIGHLIGHT=0xff363646
export INK_DIVIDER=0xff625e5a
export INK_COMMENT=0xff727169
export INK_FOREGROUND=0xffDCD7BA
export INK_FOCUS=0xff938AA9

# --- Surfaces (darkest first) ---
export INK_CONTENT5=0xff0f0f15
export INK_CONTENT4=0xff16161D
export INK_CONTENT3=0xff181820
export INK_CONTENT2=0xff1a1a22

# --- Terminal palette (normal / bright) ---
export INK_BLACK=0xff393836
export INK_BLACK_BRIGHT=0xffaca9a4
export INK_RED=0xffc4746e
export INK_RED_BRIGHT=0xffcc928e
export INK_GREEN=0xff699469
export INK_GREEN_BRIGHT=0xff72a072
export INK_YELLOW=0xffc4b28a
export INK_YELLOW_BRIGHT=0xffd4c196
export INK_BLUE_DEEP=0xff435965
export INK_BLUE_BRIGHT=0xff698a9b
export INK_MAGENTA=0xffa292a3
export INK_MAGENTA_BRIGHT=0xffb4a7b5
export INK_CYAN=0xff8ea49e
export INK_CYAN_BRIGHT=0xff96ada7
export INK_WHITE=0xffC8C093
export INK_WHITE_BRIGHT=0xffd5cd9d

# --- Accents ---
export INK_BLUE=0xff658594   # accent1 / info
export INK_ORANGE=0xffb6927b # accent2
export INK_TEAL=0xff6A9589   # accent3
export INK_SLATE=0xff7a8382  # accent4
export INK_BROWN=0xff9d7665  # rainbow4
export INK_SAGE=0xff737c73   # rainbow6
export INK_PERIWINKLE=0xff949fb5 # rainbow7

# ===================================================================
# Generic names used by the sketchybar items/plugins
# ===================================================================
export BLUE=$INK_BLUE
export GREEN=$INK_GREEN
export YELLOW=$INK_YELLOW
export RED=$INK_RED
export ORANGE=$INK_ORANGE
export MAGENTA=$INK_MAGENTA
export WHITE=$INK_FOREGROUND
export GREY=$INK_COMMENT

# ===================================================================
# General bar and item colors
# ===================================================================

# Bar background (0x8c = 55% opacity)
export BAR_COLOR=0x8c1F1F28

# Default icon and label colors
export ICON_COLOR=$WHITE
export LABEL_COLOR=$WHITE

# Item backgrounds (0x90 = 56% opacity)
export BACKGROUND_1=0x90363646 # INK_HIGHLIGHT
export BACKGROUND_2=0x90625e5a # INK_DIVIDER

# Popup colors
export POPUP_BACKGROUND_COLOR=$INK_PANEL
export POPUP_BORDER_COLOR=$INK_YELLOW
