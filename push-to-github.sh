#!/bin/bash
# Script to push code to GitHub
# Run this from the Replit Shell tab
# Usage: GITHUB_TOKEN=your_token bash push-to-github.sh

TOKEN="${GITHUB_TOKEN}"
REPO_URL="https://${TOKEN}@github.com/YassineJeridi/mega-care.git"

git config user.email "agent@replit.com"
git config user.name "Replit Agent"

if git remote get-url github 2>/dev/null; then
  git remote set-url github "$REPO_URL"
else
  git remote add github "$REPO_URL"
fi

git push github HEAD:main --force

echo "Done! Code pushed to https://github.com/YassineJeridi/mega-care.git"
