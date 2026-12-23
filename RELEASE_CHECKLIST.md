# Maintainer release checklist

Use this checklist before tagging or publishing a StackPilot release.

## Source and dependency integrity

- [ ] Review the complete diff against the previous release.
- [ ] Confirm the supported Node.js versions match package metadata and CI.
- [ ] Confirm the lockfile is current and dependencies install from a clean checkout.
- [ ] Check that no credentials, local paths, generated projects, or temporary files are committed.

## Automated verification

- [ ] Run `npm ci`.
- [ ] Run `npm test`.
- [ ] Run the repository's configured lint and template checks.
- [ ] Confirm the Windows, macOS, and Ubuntu CI matrix completed.
- [ ] Review skipped platform-specific tests; do not count skips as executions.

## Manual verification

- [ ] Exercise Runtime Doctor and each read-only manager.
- [ ] Exercise a representative framework installer workflow.
- [ ] Generate a starter project and run its documented build/test commands.
- [ ] Test Docker-dependent actions only on a machine with a running Docker daemon and Compose plugin.
- [ ] Confirm destructive or service-changing actions still require explicit confirmation.

## Release notes

- [ ] Describe user-visible changes and known limitations.
- [ ] State which platforms and workflows were actually tested.
- [ ] Do not describe untested features as verified.
- [ ] Update installation instructions if the distribution method changes.

A release is ready only when the evidence above matches the claims in its notes.