# ALISHER.DEV Project Instructions

> **Primary instructions live in [`CLAUDE.md`](CLAUDE.md).** Read it first. This file is retained as supplementary guidance; where they differ, `CLAUDE.md` takes precedence (see `DECISIONS.md` D-007).

## Project purpose
Build a distinctive personal engineering portfolio for Alisher, a frontend developer. Show real work, engineering decisions, and growth accurately. Favor evidence over claims and clarity over complexity.

## Current workflow
- Follow the phase approval system in `PROJECT_PLAN.md` and `PROJECT_STATUS.md`.
- Work only on the currently approved phase. At each phase boundary, document results, verify applicable acceptance criteria, report the actual result, and stop for explicit approval before starting the next phase.
- Do not interpret a general compliment as phase approval. Expected approval format: `APPROVE PHASE NN`.
- Read these project documents and inspect the repository before resuming work in a later session.

## Accuracy and safety
- Do not fabricate experience, employers, clients, achievements, metrics, project features, test results, or contact details.
- Keep verified facts, assumptions, and open questions distinct in `CONTENT_FACTS.md`.
- Treat supplied owner screenshots as the only available project-specific visuals. Never fabricate screenshots or present AI-generated interfaces as product evidence. Use a clearly identified neutral placeholder if a project screenshot is unavailable.
- Never expose credentials, private user data, or sensitive configuration.
- Do not deploy, publish, initialize Git, commit, change remotes, or push without separate explicit authorization for each operation (see `CLAUDE.md` §6.2).
- Before running any npm or npx command, or any other shell command, read and follow `CLAUDE.md` §6.3; the npm/npx safety and shell argument-splitting rules are defined only there.
- Keep changes inside this project root; the sole exception is the agent session scratch directory defined in `CLAUDE.md` §6.1. Deleting, cleaning, or overwriting files needs separate, target-specific approval; a phase approval is not enough (see `CLAUDE.md` §6.1).
- Avoid unnecessary dependencies and architecture. Preserve accessibility, keyboard use, reduced-motion support, and deliberate responsive behavior.

## Mandatory visual direction
Use the Dark Premium editorial direction and exact tokens from the owner’s design specification:
- Background `#090909`; secondary background `#111111`; surface `#181818`.
- Primary text `#F5F5F0`; secondary text `#929292`; borders `#292929`.
- Primary accent `#C6FF4D`; muted accent `#789B38`.
- Manrope display, Inter body, JetBrains Mono monospace.
- Swiss-inspired editorial grid, strong typography, spacious composition, large genuine project imagery, restrained lime accents, and purposeful motion.
- Avoid generic template patterns, excessive gradients, random color, unnecessary glass effects, fake metrics, and decorative technical graphics without explanatory value.
- Design mobile deliberately; respect `prefers-reduced-motion`.

## Design-system reference
- Follow `VISUAL_DIRECTION.md` and `DESIGN_SYSTEM.md` for layout, exact tokens, typography, component states, accessibility, and motion. Treat the handoff checklist as future implementation guidance.

## Technical and content constraints
- CodeBilim is the main substantial project. Starting references: `https://codebilim-phi.vercel.app` and `https://github.com/Alisher004/codebilim`. Verify repository and live behavior before making claims. Do not assume all features work or are deployed.
- Do not claim Google Sign-In or tests pass unless verified.
- Use project screenshots supplied by the owner as primary project imagery. No such assets are present in the initial workspace.
- Do not invent email, social profiles, work history, or professional availability.

## Phase reports
At phase end, update project documentation and report: phase/name/status; completed tasks; files created or modified; decisions; commands/checks actually run and their results; remaining issues; and a next-phase preview. Do not claim unrun checks or mark a phase complete when acceptance criteria are unmet.
