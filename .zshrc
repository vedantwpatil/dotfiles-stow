# =============================================================================
# 1. ENVIRONMENT VARIABLES & PATH
# =============================================================================
export BKMR_DB_URL="$HOME/.config/bkmr/bkmr.db"
export EDITOR=nvim
export VISUAL=nvim
export LANG=en_US.UTF-8
export EZA_CONFIG_DIR="$HOME/.config/eza"
export AWS_REGION=us-east-1
export OPENSSL_ROOT_DIR="/opt/homebrew/opt/openssl@3"
export DATABASE_URL="sqlite:$HOME/.local/share/triptych/todo.db"
export BUN_INSTALL="$HOME/.bun"

typeset -U path fpath
path=(
    "$HOME/.local/bin"
    "$HOME/.pixi/bin"
    "$HOME/go/bin"
    "$HOME/.cargo/bin"
    "$BUN_INSTALL/bin"
    $path
)
fpath=(
    "/opt/homebrew/share/zsh/site-functions"
    "$HOME/.docker/completions"
    $fpath
)

# =============================================================================
# 2. HISTORY
# =============================================================================
HISTSIZE=20000
SAVEHIST=20000
HISTFILE=~/.zsh_history
setopt HIST_IGNORE_DUPS
setopt HIST_EXPIRE_DUPS_FIRST
setopt HIST_FIND_NO_DUPS
setopt HIST_IGNORE_SPACE
setopt HIST_VERIFY
setopt HIST_REDUCE_BLANKS
setopt SHARE_HISTORY
setopt AUTO_CD

# =============================================================================
# 3. COMPLETION STYLING
# =============================================================================

# Case-insensitive matching
zstyle ':completion:*' matcher-list 'm:{a-zA-Z}={A-Za-z}' 'r:|[._-]=* r:|=*'
# Colored completion list
zstyle ':completion:*' list-colors "${(s.:.)LS_COLORS}"
# No zsh menu: fzf-tab owns Tab and needs this to capture the unambiguous prefix
zstyle ':completion:*' menu no
# Group results by category
zstyle ':completion:*' group-name ''
zstyle ':completion:::::' completer _expand _complete _ignored _approximate
# Required for fzf-tab group support
zstyle ':completion:*:descriptions' format '[%d]'

# fzf-tab: preview directory contents with eza when completing cd
zstyle ':fzf-tab:complete:cd:*' fzf-preview 'eza -1 --color=always -- "$realpath"'
# fzf-tab: switch groups with < and >
zstyle ':fzf-tab:*' switch-group '<' '>'
# fzf-tab: scroll preview with Ctrl-j/k
zstyle ':fzf-tab:*' fzf-flags --bind 'ctrl-j:preview-down' --bind 'ctrl-k:preview-up'

# =============================================================================
# 4. LAZY LOADERS & CLIPBOARD
# =============================================================================

# Conda — only initialized on first use
conda() {
    unfunction conda
    if [ -f "$HOME/miniforge3/etc/profile.d/conda.sh" ]; then
        . "$HOME/miniforge3/etc/profile.d/conda.sh"
    else
        export PATH="$HOME/miniforge3/bin:$PATH"
    fi
    conda "$@"
}

# Clipboard (macOS early-exit, then Linux/WSL/Cygwin)
() {
  if [[ $OSTYPE == darwin* ]]; then
    pbcopy()  { command pbcopy  "$@"; }
    pbpaste() { command pbpaste "$@"; }
  elif [[ -n $WAYLAND_DISPLAY ]] && (( $+commands[wl-copy] )); then
    pbcopy()  { wl-copy "$@"; }
    pbpaste() { wl-paste --no-newline "$@"; }
  elif [[ -n $DISPLAY ]] && (( $+commands[xclip] )); then
    pbcopy()  { xclip -selection clipboard -in  "$@"; }
    pbpaste() { xclip -selection clipboard -out "$@"; }
  elif [[ -n $DISPLAY ]] && (( $+commands[xsel] )); then
    pbcopy()  { xsel --clipboard --input  "$@"; }
    pbpaste() { xsel --clipboard --output "$@"; }
  elif (( $+commands[wl-copy] )); then
    pbcopy()  { wl-copy "$@"; }
    pbpaste() { wl-paste --no-newline "$@"; }
  elif [[ $OSTYPE == linux* && -r /proc/version && "$(< /proc/version)" == *[Mm]icrosoft* ]]; then
    pbcopy()  { clip.exe; }
    pbpaste() { powershell.exe -NoProfile -NonInteractive -Command Get-Clipboard | tr -d '\r'; }
  elif [[ $OSTYPE == (cygwin*|msys) ]]; then
    pbcopy()  { tee > /dev/clipboard; }
    pbpaste() { print -- "$(< /dev/clipboard)"; }
  else
    clip() {
      print -u2 "clip: no clipboard backend detected on this system"
      return 127
    }
    return 0
  fi
  clip() {
    if [[ -t 0 ]]; then
      pbpaste
    else
      pbcopy
    fi
  }
}

# =============================================================================
# 5. ALIASES & FUNCTIONS
# =============================================================================

# --- Navigation ---
alias -- -='cd -'
alias ..='cd ..'
alias ...='cd ../..'
alias md='mkdir -p'

# --- Quick Edits ---
_edit() {
  local editor="${VISUAL:-${EDITOR:-$(command -v nano 2>/dev/null || command -v vi 2>/dev/null)}}"
  if [[ -z "$editor" ]]; then
    echo "No editor found (tried \$VISUAL, \$EDITOR, nano, vi)" >&2
    return 1
  fi
  "$editor" "$@"
}
sconf()  { _edit "${XDG_CONFIG_HOME:-$HOME/.config}/starship.toml" }
zconf()  { _edit "${ZDOTDIR:-$HOME}/.zshrc" }
zlocal() { _edit "${ZDOTDIR:-$HOME}/.zshrc.local" }
alias reload='exec zsh'

# --- Claude ---
alias cc='claude'
alias ccomp='/usr/bin/cc'

# --- Git ---
alias g='git'
alias ga='git add'
alias gaa='git add -A'
alias gc='git commit'
alias gcm='git commit -m'
alias gcam='git commit --amend'
alias gcb='git checkout -b'
alias gcl='git clone'
alias gco='git checkout'
alias gd='git diff'
alias gds='git diff --staged'
alias gf='git fetch'
alias gl='git log --oneline --graph --decorate'
alias gla='git log --oneline --graph --decorate --all'
alias gm='git merge'
alias gp='git push'
alias gpf='git push --force-with-lease'
alias gpl='git pull'
alias gpr='git pull --rebase'
alias grb='git rebase'
alias grbi='git rebase -i'
alias grs='git restore'
alias grss='git restore --staged'
alias gs='git status'
alias gss='git status -s'
alias gst='git stash'
alias gstp='git stash pop'
alias gstl='git stash list'
alias gsw='git switch'
alias gswc='git switch -c'
alias gpsu='git push --set-upstream origin $(git branch --show-current)'
alias gundo='git reset --soft HEAD~1'
alias gnuke='git reset --hard HEAD~1'
alias gbr='git branch --sort=-committerdate'

gopen() {
  local url=$(git remote get-url origin 2>/dev/null)
  [[ -z "$url" ]] && echo "No remote 'origin' found" && return 1
  url=$(echo "$url" | sed 's|^git@\(.*\):|https://\1/|; s|\.git$||')
  open "$url" 2>/dev/null || xdg-open "$url" 2>/dev/null || { echo "Could not open: $url" >&2; return 1; }
}

# --- Disk ---
alias df='df -h'

# --- Eza (ls replacement) ---
if (( $+commands[eza] )); then
    alias ls='eza --icons --group-directories-first --git'
    alias l='eza -lh --icons --git --group-directories-first'
    alias ll='eza -l --icons --git --group-directories-first'
    alias la='eza -lah --icons --git --group-directories-first --header --time-style=relative'
    alias lt='eza --tree --level=2 --icons'
else
    alias ls='ls --color=auto'
    alias ll='ls -lah'
fi

# --- Modern Toolset ---
alias cat='bat -p --paging=never'
alias catp='bat'
alias h='tldr'
alias hup='tldr --update'
alias du='dust'
alias top='btop'
alias htop='btop'
alias watch='viddy'
alias bench='hyperfine'
# rg, procs, gping, choose, delta — use directly; aliasing breaks scripts

help() { tldr "$@" 2>/dev/null || man "$@" }

# --- Personal ---
alias rm='trash'
alias realrm='/bin/rm'
alias spt='spotify_player'
alias helium='bkmr search --fzf | xargs open'
alias clangs='clang -pedantic-errors -Wall'

bks() {
   local cmd='bkmr search --json "" | jq -r ".[] | [.id, .url, (.metadata // \"No Title\")] | @tsv"'
   eval "$cmd" | fzf --height 40% --layout=reverse \
    --header="Enter: Open | Ctrl-D: Delete" \
    --delimiter="\t" --with-nth=2,3 \
    --bind 'enter:execute(
        url=$(echo {} | cut -f2);
        if [[ "$url" == http* ]]; then
            open "$url"
        else
            echo "Not a web URL: $url"
        fi
    )+abort' \
    --bind "ctrl-d:execute(echo {1} | xargs bkmr delete)+reload($cmd)"
}

ros_dev() {
  if (( $# < 2 )) || (( $# % 2 != 0 )); then
    echo "Usage: ros_dev <container_name> <project_path> ..."
    return 1
  fi
  while (( $# >= 2 )); do
    local ROS_DEV_CONTAINER_NAME=$1
    local ROS_DEV_PROJECT_PATH=$2
    local SCRIPT_DIR="$HOME/development/research/ros2-docker-dev"
    shift 2
    if [ -d "$SCRIPT_DIR" ]; then
        (cd "$SCRIPT_DIR" && \
         ROS_DEV_CONTAINER_NAME="$ROS_DEV_CONTAINER_NAME" \
         ROS_DEV_PROJECT_PATH="$ROS_DEV_PROJECT_PATH" \
         docker-compose up -d --build)
    fi
  done
}

cur() {
  [[ -z "$1" ]] && { echo "Usage: cu <file.cu>" >&2; return 1; }
  local f="${1:t}"
  colab upload "$1" "/content/$f" && colab ssh -- "nvcc -arch=native -lineinfo $f -o /tmp/a.out && /tmp/a.out"
  local rc=$?
  local ts=$(date +%s)
  echo "$ts" > /tmp/colab_last
  (sleep 1200 && [[ -r /tmp/colab_last && "$(< /tmp/colab_last)" == "$ts" ]] && colab stop --all) >/dev/null 2>&1 &!
  return $rc
}

# =============================================================================
# 6. KEYBINDINGS (must run before Atuin, fzf, and Sheldon)
# =============================================================================

bindkey -v
KEYTIMEOUT=15

# Restore useful ctrl bindings
bindkey '^R' history-incremental-search-backward
bindkey '^A' beginning-of-line
bindkey '^E' end-of-line
bindkey '^W' backward-kill-word
bindkey '^U' backward-kill-line
bindkey '^ ' forward-char

# Fix backspace
bindkey '^?' backward-delete-char

# Arrow keys + j/k in both modes. terminfo gives the application-mode form (^[OA);
# zle doesn't enable that mode, so terminals send ^[[A. Bind both forms.
bindkey -M viins '^[[A' up-line-or-search
bindkey -M viins '^[[B' down-line-or-search
bindkey -M vicmd '^[[A' up-line-or-search
bindkey -M vicmd '^[[B' down-line-or-search
if [[ -n "${terminfo[kcuu1]}" ]]; then
    bindkey -M viins "${terminfo[kcuu1]}" up-line-or-search
    bindkey -M vicmd "${terminfo[kcuu1]}" up-line-or-search
fi
if [[ -n "${terminfo[kcud1]}" ]]; then
    bindkey -M viins "${terminfo[kcud1]}" down-line-or-search
    bindkey -M vicmd "${terminfo[kcud1]}" down-line-or-search
fi
bindkey -M viins '^P' up-line-or-search
bindkey -M viins '^N' down-line-or-search
bindkey -M vicmd 'k'  up-line-or-search
bindkey -M vicmd 'j'  down-line-or-search

# =============================================================================
# 7. CACHED TOOL INITS (rebuilt automatically when binary is newer than cache)
# =============================================================================
_cache_init() {
    local name=$1 bin=$2; shift 2
    local cache_dir="${XDG_CACHE_HOME:-$HOME/.cache}/zsh"
    local cache="${cache_dir}/${name}.zsh"
    if [[ ! -s "$cache" || "$bin" -nt "$cache" ]]; then
        mkdir -p "$cache_dir"
        "$bin" "$@" > "${cache}.tmp.$$" && mv -f "${cache}.tmp.$$" "$cache"
        zcompile "$cache" &!
    fi
    source "$cache"
}

(( $+commands[mise] ))     && _cache_init mise "$commands[mise]" activate zsh --shims
(( $+commands[starship] )) && _cache_init starship "$commands[starship]" init zsh

if (( $+commands[zoxide] )); then
    export _ZO_RESOLVE_SYMLINKS=1
    _cache_init zoxide "$commands[zoxide]" init zsh --cmd cd
fi

# Atuin owns ^R in viins and / in vicmd (loaded after bindkey -v and ^R above)
(( $+commands[atuin] )) && _cache_init atuin "$commands[atuin]" init zsh --disable-up-arrow

# FZF: skip ^R (Atuin owns it) and Alt-C (avoids Esc+c hijack in vi mode).
# Runs before sheldon so fzf-tab takes ^I cleanly.
if (( $+commands[fzf] )); then
    (( $+commands[atuin] )) && FZF_CTRL_R_COMMAND=""
    FZF_ALT_C_COMMAND=""
    export FZF_DEFAULT_COMMAND="fd --type f --strip-cwd-prefix --hidden --follow --exclude .git"
    export FZF_CTRL_T_COMMAND="$FZF_DEFAULT_COMMAND"
    _cache_init fzf "$commands[fzf]" --zsh
fi

# =============================================================================
# 8. PLUGINS (Sheldon)
# =============================================================================
(( $+commands[sheldon] )) && eval "$(sheldon source)"

# =============================================================================
# 9. BYTE-COMPILATION & LOCAL CUSTOMIZATIONS
# =============================================================================
ZSHRC_DIR="${ZDOTDIR:-$HOME}"

auto_compile() {
    local file="$1"
    if [[ -f "$file" && ( ! -s "${file}.zwc" || "$file" -nt "${file}.zwc" ) ]]; then
        zcompile "$file" &!
    fi
}

auto_compile "$ZSHRC_DIR/.zshrc"

if [[ -f "$ZSHRC_DIR/.zshrc.local" ]]; then
    auto_compile "$ZSHRC_DIR/.zshrc.local"
    source "$ZSHRC_DIR/.zshrc.local"
fi
