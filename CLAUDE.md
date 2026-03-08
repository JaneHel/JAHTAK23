# CLAUDE.md

This file provides guidance for AI assistants working in this repository.

## Project Overview

**JAHTAK23** is a personal learning repository for junior software development
(Estonian: "Õpin nooremtarkvaraarendajaks" — "Learning to be a junior software
developer").

The repository is in its early/stub stage — no source code, dependencies, or
build system have been added yet.

## Repository State

| Aspect | Status |
|---|---|
| Source code | None yet |
| Dependencies | None |
| Tests | None |
| CI/CD | None |
| Build system | None |
| License | GNU GPL v3 |

## Git Conventions

- **Primary branch:** `master`
- **Remote:** `JaneHel/JAHTAK23`
- **Commit style:** Short, descriptive imperative messages (e.g., `Add login form`, `Fix README typo`)
- Commit signing is enabled via SSH (`gpg.format=ssh`)

## Development Guidelines

Since no technology stack has been chosen yet, the following general principles
apply:

### Starting a New Feature

1. Create a descriptive branch from `master`:
   ```
   git checkout -b feature/<short-description>
   ```
2. Make focused, atomic commits.
3. Open a pull request against `master` when ready for review.

### Adding a Tech Stack

When the project gains a programming language and toolchain, update this file
with:

- Language version and runtime requirements
- How to install dependencies
- How to run the project locally
- How to run tests
- Linting/formatting rules and how to apply them
- Any environment variables required (`.env.example` pattern)

## Recommended Practices for AI Assistants

- **Do not invent conventions** — only document what actually exists in the repo.
- **Keep changes minimal and focused** — this is a learning repo; prefer
  clarity over cleverness.
- **Prefer editing existing files** over creating new ones unless a new file is
  clearly required.
- **Ask before introducing new dependencies** — the owner is learning; explain
  what each dependency does.
- **Write beginner-friendly commit messages** explaining the "why", not just the
  "what".
- **No over-engineering** — match complexity to the current stage of the project.
