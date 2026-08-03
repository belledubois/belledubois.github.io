#!/usr/bin/env bash
# Build the site and publish it to the gh-pages branch, which GitHub Pages
# serves. Source stays on main; only generated HTML lands on gh-pages, so
# `git log` on main stays readable.
#
# The token this machine holds has no `workflow` scope, so a GitHub Actions
# deploy cannot be created. Building here and pushing the result is not a
# workaround for that — it is the same output with the build box under our
# control, and it means a deploy can be verified locally before it ships.
set -euo pipefail
cd "$(dirname "$0")"

BRANCH=gh-pages
WORKTREE=.deploy

for cmd in git rsync npx; do
  command -v "$cmd" >/dev/null || { echo "missing: $cmd" >&2; exit 1; }
done

# Refuse to publish from a dirty tree. A deploy commit names the source commit
# it came from; if uncommitted edits could ship, that reference is a lie and
# there is no way back from a live page to the source that produced it.
if [ -n "$(git status --porcelain)" ]; then
  echo "Working tree is dirty — commit or stash first." >&2
  git status --short >&2
  exit 1
fi

SRC_COMMIT=$(git rev-parse --short HEAD)

echo "Building..."
npx @11ty/eleventy

# A stale worktree from an interrupted run would make `worktree add` fail.
git worktree remove --force "$WORKTREE" 2>/dev/null || true

git fetch -q origin "$BRANCH" 2>/dev/null || true
if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  git worktree add -q "$WORKTREE" "$BRANCH"
elif git show-ref --verify --quiet "refs/remotes/origin/$BRANCH"; then
  git worktree add -q --track -b "$BRANCH" "$WORKTREE" "origin/$BRANCH"
else
  echo "Branch $BRANCH does not exist. See README — it is created once, by hand." >&2
  exit 1
fi

# --delete is the point of using rsync here: a page that was renamed or removed
# must disappear from the live site too. A plain copy would leave the old URL
# serving forever, which is the classic way a static site accumulates ghosts.
rsync -a --delete --exclude '.git' _site/ "$WORKTREE"/

# Without this, Pages runs the output through Jekyll, which silently drops any
# file or directory whose name starts with an underscore.
touch "$WORKTREE/.nojekyll"

git -C "$WORKTREE" add -A
if git -C "$WORKTREE" diff --cached --quiet; then
  echo "Built output is unchanged — nothing to deploy."
else
  git -C "$WORKTREE" commit -q -m "Build from ${SRC_COMMIT}"
  git -C "$WORKTREE" push -q origin "$BRANCH"
  echo "Deployed build from ${SRC_COMMIT} to ${BRANCH}."
fi

git worktree remove --force "$WORKTREE"
