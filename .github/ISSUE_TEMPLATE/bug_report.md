---
name: 🐛 Bug report
about: Something isn't working the way the docs say it should
title: "[Bug]: "
labels: bug
assignees: ''
---

## Describe the bug

A clear, concise description of what's going wrong.

## Command used

```bash
# the exact command, including every flag
make-folder-txt --skip-large 2MB --ignore-folder node_modules
```

## Expected behavior

What you expected to happen.

## Actual behavior

What actually happened. Paste the full terminal output if there's an error.

```
paste output here
```

## Environment

- **make-folder-txt version:** (run `make-folder-txt --version`)
- **Node.js version:** (run `node -v`)
- **OS:** (e.g. Windows 11, macOS 15, Ubuntu 24.04)

## Project structure (if relevant)

If the bug depends on the shape of the folder you ran it on, a minimal
example tree helps a lot:

```
my-project/
├── src/
│   └── index.js
└── .txtignore
```

## Additional context

Anything else that might be relevant — a `.txtignore` you're using, whether
`--force` changes the result, etc.
