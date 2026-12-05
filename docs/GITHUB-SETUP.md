# One-time setup (Amir only, about 10 minutes)

Things only the repo owner can click. Do them after PR #1 (the site) is merged.

## 1. Turn on Codex reviews

You need a ChatGPT plan with Codex cloud (Plus works). Reviews count toward your Codex usage limit.

1. Go to **chatgpt.com/codex** and connect GitHub. When GitHub asks, give the app access to **only** `personal-platform`.
2. Go to **chatgpt.com/settings/code-review**, pick `personal-platform`, and turn on **Automatic review**.
3. Test it: on any open PR, comment `@codex review`. Codex reacts with 👀 and posts a review.

Codex follows the `## Code Review Rules` section in `AGENTS.md`.

## 2. Repo settings (free, works on a private repo)

**Settings → General → Pull Requests:**
- Turn on **Automatically delete head branches** (keeps the branch list clean).
- Optional: allow only **Squash merging** so `main` gets one commit per task.

## 3. Protect `main` (needs a choice)

GitHub Free does **not** allow branch protection or rulesets on private repos (checked: the API answers "Upgrade to GitHub Pro or make this repository public"). Three options:

| Option | Cost | Effect |
|---|---|---|
| A. Make the repo public | Free | Protection works, and the code itself becomes proof of skill for recruiters. History checked 5 Dec 2026: no secrets, phone, private email, CV files or Job Tracker data. |
| B. GitHub Pro | about $4/month | Protection works and the repo stays private. |
| C. Stay as is | Free | No hard lock. AI tools already never push to `main` (AGENTS.md rule 10), so it relies on that rule. |

If you pick A or B, add a ruleset: **Settings → Rules → Rulesets → New branch ruleset**
- Name `main`, Enforcement **Active**, Target **Default branch**.
- Tick **Restrict deletions** and **Block force pushes**.
- Tick **Require a pull request before merging**, with **0** required approvals. (Claude opens PRs under your account, and GitHub won't let you approve your own PR. Your merge click is the approval.)
- Tick **Require status checks to pass** and add **Check, test, build, e2e, a11y, links** (the CI job).
- Leave **Bypass list** empty.
