#!/bin/sh
# Builds the public site into ./site for Vercel.
# Only the wireframe pages go out. apps/ (the original UR/PA app source) is left out on purpose.
set -e
rm -rf site
mkdir -p site
cp index.html catalog.js workflows.js site/
cp -R kit data wireframes templates site/
echo "Site built: $(find site -type f | wc -l) files"
