# How to use this bundle

This folder contains the community-health files GitHub checks for under
**Insights → Community Standards**. Your existing `README.md` already
covers the description/README requirement, so it isn't duplicated here —
just copy everything below into the root of your `make-folder-txt` repo:

```
make-folder-txt/
├── README.md                          ← you already have this
├── LICENSE                            ← add
├── CODE_OF_CONDUCT.md                 ← add
├── CONTRIBUTING.md                    ← add
├── SECURITY.md                        ← add
├── SUPPORT.md                         ← add
├── CHANGELOG.md                       ← add
└── .github/
    ├── PULL_REQUEST_TEMPLATE.md       ← add
    └── ISSUE_TEMPLATE/
        ├── config.yml                 ← add
        ├── bug_report.md              ← add
        └── feature_request.md         ← add
```

## Two things to update before pushing

1. **`.github/ISSUE_TEMPLATE/config.yml`** — replace
   `REPLACE_WITH_OWNER` in both URLs with your actual GitHub username or
   org. If you don't have Discussions enabled on the repo, either enable it
   (Settings → General → Features) or remove that `contact_links` entry.
2. **`CHANGELOG.md`** — the `[1.0.0]` entry is reconstructed from your
   README's feature list as a starting point. Adjust the version number and
   date to match your actual npm release history, and keep adding entries
   under `[Unreleased]` as you ship changes.

## What you'll see in GitHub afterward

Once these are pushed, **Insights → Community Standards** in your repo
should show checkmarks for: Description, README, Code of conduct,
Contributing, License, Issue templates, and Pull request template. The
remaining two items GitHub checks ("Repository admins read/write access"
and "Security policy") are satisfied by repo settings and `SECURITY.md`
respectively — `SECURITY.md` is included here.
