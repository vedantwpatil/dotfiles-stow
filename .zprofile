# The following lines were added by Docker Desktop to add commands to your PATH.
export PATH="$PATH:/Users/vedantpatil/.docker/bin"
# End of Docker Desktop section.

eval "$(/opt/homebrew/bin/brew shellenv)"

# Setting PATH for Python 3.12
# The original version is saved in .zprofile.pysave
PATH="/Library/Frameworks/Python.framework/Versions/3.12/bin:${PATH}"
export PATH

##
# Your previous /Users/vedantpatil/.zprofile file was backed up as /Users/vedantpatil/.zprofile.macports-saved_2024-07-21_at_01:02:31
##

# MacPorts Installer addition on 2024-07-21_at_01:02:31: adding an appropriate PATH variable for use with MacPorts.
export PATH="/opt/local/bin:/opt/local/sbin:$PATH"
# Finished adapting your PATH environment variable for use with MacPorts.


# MacPorts Installer addition on 2024-07-21_at_01:02:31: adding an appropriate MANPATH variable for use with MacPorts.
export MANPATH="/opt/local/share/man:$MANPATH"
# Finished adapting your MANPATH environment variable for use with MacPorts.


# Added by OrbStack: command-line tools and integration
# This won't be added again if you remove it.
source ~/.orbstack/shell/init.zsh 2>/dev/null || :
export PATH="$PATH:/Applications/Visual Studio Code.app/Contents/Resources/app/bin"


# Added by Antigravity CLI installer
export PATH="/Users/vedantpatil/.local/bin:$PATH"

# Added by Obsidian
export PATH="$PATH:/Applications/Obsidian.app/Contents/MacOS"
