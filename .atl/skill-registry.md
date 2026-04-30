# Skill Registry — postman-clone

Generated: 2026-04-30

## User Skills (~/.claude/skills/)

| Skill                       | Trigger                                                |
| --------------------------- | ------------------------------------------------------ |
| branch-pr                   | When creating a PR or preparing changes for review     |
| engram-sync                 | When syncing Engram memory across machines             |
| go-testing                  | When writing Go tests or using teatest/Bubbletea       |
| judgment-day                | When user says "judgment day", "dual review", "juzgar" |
| sdd-apply                   | When orchestrator launches implementation of tasks     |
| sdd-archive                 | When orchestrator archives a completed change          |
| sdd-design                  | When orchestrator creates technical design             |
| sdd-explore                 | When orchestrator investigates an idea or codebase     |
| sdd-init                    | When initializing SDD in a project                     |
| sdd-propose                 | When orchestrator creates a change proposal            |
| sdd-spec                    | When orchestrator writes specs for a change            |
| sdd-tasks                   | When orchestrator breaks down a change into tasks      |
| sdd-verify                  | When orchestrator validates implementation vs specs    |
| sentry-react-setup          | When adding Sentry to a React app                      |
| vercel-react-best-practices | When writing/reviewing/refactoring React code          |
| webapp-testing              | When testing local web apps with Playwright            |
| skill-creator               | When creating new AI agent skills                      |
| find-skills                 | When looking for installable skills                    |
| issue-creation              | When creating a GitHub issue or reporting a bug        |

## Compact Rules for This Project (postman-clone)

### vercel-react-best-practices

- Prefer React Server Components where possible; isolate `use client` to leaf nodes
- Use `useCallback`/`useMemo` only when profiling shows benefit — not preemptively
- Avoid inline object/function props that break referential equality
- Co-locate data fetching with components; avoid prop-drilling fetched data

### webapp-testing

- Write Playwright tests for critical user flows (send request, import OpenAPI, generate code)
- Capture screenshots on failure for debugging

## Project Conventions (CLAUDE.md)

- No AI attribution in commits; use conventional commits
- Never build after changes
- Never agree without verification — always check code/docs first
- TypeScript always; no axios (security concerns)
- Strict TDD Mode: ENABLED
