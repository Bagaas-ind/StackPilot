# Supported runtime matrix

StackPilot itself requires Node.js 22 or 24. Other tools are optional to launch the CLI and are required only by the workflow that uses them.

| Tool | Role | Expected behavior when missing |
| --- | --- | --- |
| Node.js 22 / 24 | Runs StackPilot | Required; report an actionable error |
| npm | Package and framework workflows | Required by the CLI bootstrap |
| PHP 8.2+ | Laravel backend generation | Explain the missing prerequisite; allow documented backend skip where supported |
| Composer 2.x | Laravel dependency installation | Explain the missing prerequisite |
| Python | Python-related workflows | Report unavailable only for workflows that need it |
| Java | Java-related workflows | Report unavailable only for workflows that need it |
| Git | Repository operations | Report unavailable only for workflows that need it |
| Docker | Container workflows | Distinguish missing CLI from unreachable daemon |

## Diagnostic wording

A missing executable means it was not found through the current process PATH. It does not prove that an application or service is not installed elsewhere. A successful version command proves the executable responds; it does not validate every feature of that tool.

Keep this table synchronized with the runtime checks and installer prerequisites when support changes.

## Verification before changing support

When adding or changing a supported runtime:

1. Verify the minimum version against the actual command or package requirements.
2. Check both executable discovery and version parsing.
3. Cover missing, malformed, and unsupported version output.
4. Keep optional tools from blocking unrelated workflows.
5. Update the installer guidance and this matrix in the same change.

Do not mark a runtime as supported based only on a successful version command; exercise the workflow that depends on it.