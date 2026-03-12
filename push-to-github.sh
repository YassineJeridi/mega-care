#!/bin/bash
# Script to push code to GitHub
# Run this from the Replit Shell tab

TOKEN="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"
REPO_URL="https://${TOKEN}@github.com/YassineJeridi/mega-care.git"

git config user.email "agent@replit.com"
git config user.name "Replit Agent"

# Add or update the GitHub remote
if git remote get-url github 2>/dev/null; then
  git remote set-url github "$REPO_URL"
else
  git remote add github "$REPO_URL"
fi

# Push to main branch
git push github HEAD:main --force

echo "Done! Code pushed to https://github.com/YassineJeridi/mega-care.git"
