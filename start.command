#!/bin/sh
# Double-click this file to open the website. Close the window to stop it.
cd "$(dirname "$0")" || exit 1
export PATH="$PWD/../.tools/node/bin:$PATH"
npm run dev -- --open
