# Contributing to make-folder-txt

Thanks for taking the time to contribute — bug reports, feature ideas, docs
fixes, and pull requests are all welcome.

## Before you start

- Check [open issues](../../issues) to see if your bug or idea is already
  tracked.
- For anything bigger than a small fix (a new flag, a behavior change),
  open an issue first so the approach can be agreed on before you spend time
  writing code.
- By participating in this project you agree to follow the
  [Code of Conduct](./CODE_OF_CONDUCT.md).

## Development setup

make-folder-txt is zero-dependency, pure Node.js, so setup is light:

```bash
# 1. Fork the repo, then clone your fork
git clone https://github.com/<your-username>/make-folder-txt.git
cd make-folder-txt

# 2. Install dev dependencies (if any are added later)
npm install

# 3. Link the CLI locally so `make-folder-txt` runs your working copy
npm link
```

Requirements: **Node.js v14.0.0 or higher**.

## Making a change

1. Create a branch off `main` with a descriptive name:
   ```bash
   git checkout -b feature/my-feature
   # or
   git checkout -b fix/short-bug-description
   ```
2. Make your change. Keep the zero-dependency philosophy in mind — avoid
   adding npm packages unless there's genuinely no reasonable way to do it
   with Node's standard library.
3. Test it manually against a real project folder, and against edge cases
   relevant to your change (e.g. an empty folder, a `.txtignore` with
   wildcards, a Windows-style path) before opening a PR. If the project has
   an automated test suite by the time you read this, run it with
   `npm test`.
4. Keep commits focused and write clear messages, for example:
   ```
   fix: handle trailing slash in --ignore-folder paths
   feat: add --split-size validation for decimal units
   docs: clarify --reverse overwrite behavior
   ```
5. Update the README if your change adds, removes, or changes a flag's
   behavior — docs and code should land in the same PR.

## Submitting a pull request

```bash
git push origin feature/my-feature
```

Then open a PR against `main`. In the description:

- Explain **what** changed and **why**.
- Link any related issue (e.g. `Closes #12`).
- Note any platforms you tested on (Windows / macOS / Linux), since this
  tool has to behave consistently across all three.

A maintainer will review, may ask for changes, and will merge once it's
ready. Please be patient — this is a community project.

## Reporting bugs

Open a [bug report](../../issues/new?template=bug_report.md) and include:

- The exact command you ran (flags included)
- What you expected to happen
- What actually happened, including any error output
- Your OS and Node.js version (`node -v`)

## Suggesting features

Open a [feature request](../../issues/new?template=feature_request.md) and
describe the problem you're trying to solve, not just the flag you want —
that makes it easier to find the best solution, which might already exist.

## Style notes

- Match the existing code style in the file you're editing rather than
  introducing a new one.
- Prefer small, readable functions over clever one-liners — this is a CLI
  tool people will need to debug at 11pm.
- Cross-platform behavior matters more than elegance: if a fix only works on
  one OS, it isn't done yet.

Thanks again for contributing!
