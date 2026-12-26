# StackPilot release process

This process keeps the published CLI aligned with the source tree and supported runtime contract.

## Prepare
1. Review merged changes and confirm the working tree is represented by the intended release commit.
2. Update the changelog with user-visible behavior only.
3. Check that the package version and CLI-reported version are consistent.
4. Review the package `files` allowlist so templates, scripts, locales, and documentation required at runtime are included.

## Verify
1. Run `npm test` on Node.js 22 and Node.js 24.
2. Run the CLI help command from a clean install.
3. Exercise at least one non-interactive command path.
4. Verify Windows command execution on a Windows runner, including a workspace path containing spaces.
5. Confirm missing optional tools are reported without crashing unrelated commands.
6. Inspect the packed archive before publishing; ensure no secrets, local configuration, or development artifacts are included.

## Publish and follow up
1. Create a version tag only after the verification steps pass.
2. Publish the package only when the npm package name and ownership are confirmed.
3. Install the published version in a clean temporary project and verify its entry point.
4. Record the tested Node.js versions and any platform-specific limitations in the release notes.

A checklist item is not complete merely because a workflow exists; it must pass on the release candidate.
