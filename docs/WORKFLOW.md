# How work flows (Claude, Codex, Cursor, Amir)

GitHub is the hub. Tasks are **issues**, work happens on **branches**, changes arrive as **PRs**, and `AGENTS.md` is the rulebook every tool reads.

## Who does what

| Who | Job | Branch |
|---|---|---|
| Claude | Main builder: features, pages, tests | `claude/PW-<n>-<slug>` |
| Cursor | Small hands-on edits on Amir's Mac (≤ ~50 lines, ≤ 3 files) | `cursor/PW-<n>-<slug>` |
| Codex | Automatic reviewer on every PR. Builds only when Claude is busy on other files | `codex/PW-<n>-<slug>` |
| ChatGPT | Second opinion on product and wording. No repo access | none |
| Amir | Writes issues, checks the preview, merges | none |

`PW-<n>` is the issue number: issue #12 is PW-12. Claude sessions in the Claude project may use an auto-named `claude/...` branch; that's fine, the PR title still carries the ID.

## Daily flow

1. **Issue.** Amir opens a *Task* or *Bug* issue (templates are ready) and picks who does it.
2. **Build.** That tool works on its own branch and opens a PR with `Closes #<n>`.
3. **Check.** CI runs `pnpm verify`. Codex reviews the PR automatically and flags only serious (P0/P1) issues. Want another look? Comment `@codex review`.
4. **Fix.** The PR's author fixes CI failures and Codex findings on the same branch.
5. **Merge.** Amir merges when CI is green, no P0/P1 is open, and the preview looks right. The issue closes itself.

## Rules that keep it fast and calm

- **One task per tool at a time, one tool per branch.** Never two tools on the same branch.
- **Parallel only on different files.** E.g. Claude on `/projects` while Cursor fixes a typo in `site.config.ts`.
- **Small PRs.** If a task grows past about a day, split the issue.
- **No tool reviews its own work as the final check.** Claude builds, Codex reviews, Amir decides.
- **Never push to `main`.** Everything lands through a PR.

## Quick prompts

- Claude: "Build issue #12." (it reads AGENTS.md §5.1 and the issue)
- Cursor: paste AGENTS.md §5.3 plus the issue text.
- Codex extra review: comment `@codex review` on the PR.

One-time GitHub and Codex settings: [GITHUB-SETUP.md](GITHUB-SETUP.md).
