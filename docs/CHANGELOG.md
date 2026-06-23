# Changelog

All notable changes to make-folder-txt will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/).

> **Note:** the entries below are written from the feature set described in
> the current README. Replace the version number and date with your actual
> release tag, and split history into separate version sections going
> forward as you cut new releases.

## [Unreleased]

### Added

- Nothing yet — add new unreleased changes here as you work on them.

## [1.0.0] - 2026-06-24

### Added

- Core feature: walk a project folder and dump it into a single readable
  `.txt` file with a folder-tree summary plus full file contents.
- `--help` / `-h` and `--version` / `-v` flags.
- `--copy` to send output straight to the system clipboard instead of (or
  alongside) writing a file.
- `--force` to override all ignore rules and size limits for a fully
  unfiltered dump.
- File size controls: 500KB default skip threshold, configurable via
  `--skip-large <size>`, removable entirely via `--no-skip`.
- Output splitting via `--split-method <folder|file|size>` with
  `--split-size` for the size-based method.
- `--reverse` mode to rebuild an original folder structure from a
  previously generated dump, with `--force` to overwrite existing files.
- Selective filtering via `--ignore-folder` / `-ifo`, `--ignore-file` /
  `-ifi`, `--only-folder` / `-ofo`, and `--only-file` / `-ofi`.
- `.txtignore` file support, with `.gitignore`-style syntax: plain names,
  wildcards, trailing-slash folder patterns, and `#` comments.
- Automatic skipping of `node_modules`, `.git`, build output folders,
  binaries, archives, fonts, lockfiles, and OS system files.
- Cross-platform support for Windows, macOS, and Linux.

[Unreleased]: ../../compare/v1.0.0...HEAD
[1.0.0]: ../../releases/tag/v1.0.0
