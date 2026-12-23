# Windows launcher troubleshooting

This guide covers the Windows 10/11 x64 launcher. It does not replace the README installation instructions.

## Before running

- Use a regular CMD or PowerShell window; administrator access is not required.
- Confirm the machine has internet access.
- Close an older StackPilot terminal before retrying an installation.
- Review `scripts/install.ps1` before executing a downloaded copy.

## Common symptoms

### The launcher cannot download Node.js

Check connectivity to the official Node.js download host and retry. The launcher verifies the downloaded archive checksum; do not bypass that verification when a download fails.

### StackPilot starts but a framework workflow reports a missing tool

Runtime Doctor is diagnostic. Install the prerequisite for the selected workflow, reopen the terminal if PATH changed, and run the relevant check again. PHP/Composer, Python, Java, and Docker are not bundled as universal prerequisites.

### A command is not recognized after installation

Open a new terminal and check the executable path. The portable Node runtime used by the launcher is scoped to the current Windows user and is not intended to modify the machine-wide PATH.

### A generated project fails after creation

Read the complete output from Composer, npm, or the framework installer. Check the generated project's own prerequisites before rerunning setup. Avoid deleting a project directory until you have inspected whether it contains work you want to keep.

## Safe retry procedure

1. Exit StackPilot normally.
2. Preserve any generated project directories.
3. Reopen a regular terminal.
4. Run the documented launcher command again.
5. If the issue persists, capture the exact command, Windows version, and error output with secrets removed.

Do not paste access tokens, private keys, or full environment files into an issue.