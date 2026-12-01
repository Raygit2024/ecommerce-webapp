# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

The project guide (stack, commands, architecture, UI conventions, git workflow) lives in `AGENTS.md` so other coding agents share it:

@AGENTS.md

## Claude Code specifics

- **Skills:** use `/build-ui` (`.claude/skills/build-ui/SKILL.md`) for any new or significantly changed customer-facing page or component. It covers reusing components, checking responsive layouts, running the app and running the checks.
- **Permissions** (`.claude/settings.json`):
  - Reading or editing `.env` and `.env.*` is denied. This includes `.env.example`, so don't try to read it with other commands either.
  - `git push` always asks for approval.
- **Planning:** for multi-step work (schema changes, new features, git operations), the user often switches to plan mode first. Keep plans short and list exactly what will be committed or pushed.
