# ALISHER.DEV — Primary Project Instructions (CLAUDE.md)

This is the primary instruction file for any agent working on ALISHER.DEV. It is derived from the owner's master instruction (adopted 2026-11-14, see `DECISIONS.md` D-007). `AGENTS.md` remains as supplementary project guidance; where they differ, this file takes precedence and the owner's explicit instructions take precedence over both.

## 1. Start of every session (mandatory)
Before doing any work:
1. Read `PROJECT_STATUS.md` (current phase, status, blockers, open checklists).
2. Read `PROJECT_PLAN.md` (roadmap, acceptance criteria) and `DECISIONS.md`.
3. Read `CONTENT_FACTS.md` before writing any personal or project content.
4. Inspect the workspace state and compare it with what the docs claim. Report any discrepancy before acting on it.
5. Read `AGENTS.md` for supplementary rules (CodeBilim constraints, accessibility, dependency restraint, visual avoid list).

## 2. Project
- **Name:** ALISHER.DEV — personal engineering portfolio for Alisher, Frontend Developer.
- **Owner:** Alisher. The owner makes all major product, design, and phase-approval decisions.
- **Agent roles:** Senior Frontend Engineer, Software Architect, Senior UI/UX Designer, Design Systems Engineer, QA Engineer, Technical Reviewer.
- **Workspace:** `/Users/macintosh/Desktop/ALISHER.DEV`. Work only inside this directory; the sole exception is the agent session scratch directory defined in §6.1.

## 3. Phase workflow and strict approval rule
- The roadmap is Phases 00–12 in `PROJECT_PLAN.md` (0–100%). Execute **one phase at a time**.
- Only the exact command for the current phase authorizes it: `APPROVE PHASE 00`, `APPROVE PHASE 01`, … `APPROVE PHASE 12`.
- General feedback, praise, or "looks good" is **never** approval. Correction requests keep work in the current phase.
- Never start a new phase without its exact approval. Never ask for next-phase approval while current-phase tasks remain incomplete.
- A phase is complete only when **all** of the following hold:
  1. All its tasks are completed.
  2. Its acceptance criteria are satisfied.
  3. Relevant verification has been performed (and actually run).
  4. Documentation is updated.
  5. The owner has received a completion report.
- **Completion report contents:** phase number/name/status; completed tasks; files created or modified; decisions; commands/checks actually run with real results; remaining issues; next-phase preview and the exact approval command required.

## 4. Mandatory visual identity
Dark Premium · editorial minimalism · engineering aesthetics · large typography · sophisticated spacing · lime accents · refined animation.

| Role | Value |
|---|---|
| Background | `#090909` |
| Secondary background | `#111111` |
| Surface | `#181818` |
| Primary text | `#F5F5F0` |
| Secondary text | `#929292` |
| Border | `#292929` |
| Accent | `#C6FF4D` |
| Muted accent | `#789B38` |

Typography: **Manrope** (display), **Inter** (body/UI), **JetBrains Mono** (technical metadata). Never substitute palette values or font families.

Detailed rules: `VISUAL_DIRECTION.md` (art direction) and `DESIGN_SYSTEM.md` (tokens, components, accessibility, motion). Preserve the established direction unless the owner explicitly changes it.

## 5. Content and evidence rules
- The owner supplies screenshots of their own projects only. Do not request unrelated inspiration screenshots.
- Never invent screenshots, project features, statistics, achievements, employers, dates, contact details, or test results.
- Keep owner-supplied context, independently verified facts, and open questions separate in `CONTENT_FACTS.md`.
- Missing project imagery → clearly labeled neutral placeholder, never a synthetic product image.
- Do not assume personal details (including pronouns) that the owner has not stated.

## 6. Safety
- Work only inside the project directory; the sole exception is the agent session scratch directory defined in §6.1.
- Never expose secrets or credentials; never commit `.env*` files other than `.env.example`.
- Never deploy without explicit approval. Never push to GitHub without explicit approval.
- Never perform irreversible or outward-facing operations without explicit approval.
- Never bypass permission controls.
- Never claim tests or checks passed without executing them. Never mark incomplete tasks as completed.
- Install, remove, or repair dependencies only within an approved phase whose scope includes it.

### 6.1 Separate approval for destructive file operations
A phase approval (`APPROVE PHASE NN`) does **not** authorize any of the following. Each needs its own explicit owner approval naming the exact target, given after the agent has shown what will be affected:
- Deleting, cleaning up, or emptying any file or directory, including `node_modules/`, `.next/`, build output, lockfiles, and caches.
- Overwriting or wholesale replacing an existing file, including documentation, `src/`, configuration (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`, `.env*`), and owner-supplied assets such as screenshots.
- Any write, deletion, or cleanup outside the project directory (for example `~/.npm`, global config, other projects).
- Exception: the agent's session scratch directory may hold temporary files and redirected tool logs/caches. Nothing in it is project content, and nothing else outside the project may be written.

Rules:
- Before the operation, show the exact paths and, for edits to existing files, the exact diff.
- One approval covers only the operation and targets named; it does not carry over to later operations.
- Use targeted edits to existing files instead of rewriting them.
- Never use bulk or recursive deletion (`rm -rf`, `git clean`, `npm cache clean`, and similar) without approval naming that command and path.

### 6.2 Git: each operation separately approved
Each of the following needs its own explicit approval at the time it is performed. Approval of one does not imply another, and a phase approval implies none of them:
1. `git init`
2. Each commit, after showing the files to be staged and the commit message
3. Adding or changing a remote
4. Each push, after naming the remote and branch
- History-rewriting or destructive Git commands (`reset --hard`, `rebase`, `push --force`, `branch -D`, `clean`, `checkout -- <file>`, `restore`) are also separately approved.
- Commit author identity is confirmed with the owner before the first commit.

### 6.3 Read-only means no side effects anywhere
The 2026-11-14 npm log incident (`PROJECT_STATUS.md`) showed that "read-only" commands can still change files outside the project.
- Before running a command during read-only inspection, check whether it writes logs, caches, or config. If it does and the location cannot be kept inside an agent scratch directory or a Git-ignored project directory, ask first.
- **npm/npx:** every invocation must pass `--logs-dir=<agent scratch dir or Git-ignored project dir>` and `--update-notifier=false`. Without them, npm writes to and rotates the global `~/.npm/_logs/` (default `logs-max` 10) on each logging run, deleting other projects' logs, and periodically writes `~/.npm/_update-notifier-last-checked`.
- During read-only inspection, network commands (`npm view` etc.) also pass `--cache=<agent scratch dir>`.
- Never use `--logs-max=0` without an isolated `--logs-dir`: npm still runs cleanup and would delete every log in the target folder.
- **Pass each npm flag as its own shell argument.** Never put several flags in one ordinary string variable and expand it (`F="--logs-dir=… --update-notifier=false"; npm … $F`). zsh (this machine's default shell) does not split unquoted variables, so npm receives one argument: the 2026-11-15 test turned this into a `--logs-dir` path ending in ` --update-notifier=false`, and the notifier stayed on. Bash does split, but the pieces are also glob-expanded, so the pattern is unsafe there too. Safe forms:
  - Direct arguments: `npm config get registry --logs-dir="$LOGS" --update-notifier=false`
  - Array: `F=(--logs-dir="$LOGS" --update-notifier=false); npm config get registry "${F[@]}"`. Verified on this machine in Bash 3.2.57 and zsh 5.9 only; not assumed portable to other shells (POSIX `sh` has no arrays).
- **All shell commands: argument-splitting safety.** The same rule applies to every command where word splitting changes the result, not only npm: flag lists, file lists, and loops. Never rely on an unquoted variable to split into several items (`cmd $FLAGS`, `for f in $LIST`). zsh will not split it, while Bash splits and glob-expands it. During R6 an agent analysis loop `for f in $L` ran under zsh, iterated once over the whole list, and gave an invalid count. Safe patterns used successfully in this session:
  - Direct, individually quoted arguments: `cmd --a="$X" --b`
  - Arrays: `"${ARR[@]}"` (Bash 3.2.57, zsh 5.9)
  - `find … -exec cmd {} +` instead of looping over a captured file list
  - `while IFS= read -r line; do …; done < file` for newline-separated input (Bash)
  - Quote every expansion that holds a path (`"$P"`); paths here may contain spaces.
- Do not assume these patterns are portable to other shells unless verified there.
- Prefer non-tool inspection (`ls`, `cat`, `stat`, `grep`, `curl -o /dev/null`) when it gives the same information.
- Report any unintended side effect immediately and record it in `PROJECT_STATUS.md` and `CHANGELOG.md`. Do not hide it, minimize it, or state that something was restored unless restoration was actually performed and verified.

## 7. Documentation set (keep current)
| File | Purpose |
|---|---|
| `CLAUDE.md` | Primary agent instructions (this file) |
| `AGENTS.md` | Supplementary project instructions; points here |
| `PROJECT_PLAN.md` | Roadmap, phases 00–12, acceptance criteria |
| `PROJECT_STATUS.md` | Current phase, status, blockers, checklists |
| `DECISIONS.md` | Decision log (D-NNN) |
| `CONTENT_FACTS.md` | Supplied vs. verified facts, missing facts |
| `CHANGELOG.md` | Meaningful changes, chronological (oldest first) |
| `PRODUCT_BRIEF.md`, `CONTENT_INVENTORY.md`, `CONTENT_GAPS.md` | Phase 01 strategy and content readiness |
| `VISUAL_DIRECTION.md`, `DESIGN_SYSTEM.md` | Phase 02–03 design references |

## 8. Working principles
Quality over speed. Evidence over assumptions. One phase at a time.
