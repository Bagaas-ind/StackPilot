# Runtime Doctor Reference

Runtime Doctor helps identify development tools available to the current shell. It is a diagnostic view, not an installer or a system repair utility.

## Detection categories

| Tool | Typical executable | Why it may matter |
| --- | --- | --- |
| Node.js | `node` | Runs StackPilot and JavaScript tooling. |
| npm | `npm` | Installs JavaScript packages. |
| PHP | `php` | Runs PHP applications and framework tooling. |
| Composer | `composer` | Manages PHP dependencies. |
| Python | `python` / `python3` | Runs Python projects and utilities. |
| Java | `java` | Runs Java applications and related tooling. |
| Git | `git` | Manages source-control operations. |
| Docker | `docker` | Supports container workflows when installed and available. |

The exact set of required tools depends on the selected workflow. Node.js and npm are needed to run StackPilot; the other tools are optional to the CLI itself.

## Understanding a missing result

A tool may be installed but not detected if its executable directory is not present in the current process PATH, the shell has not been restarted after installation, or the executable uses a different command name.

Try these checks in the same terminal:

```powershell
Get-Command node, npm, php, composer, python, java, git, docker -ErrorAction SilentlyContinue
$env:Path -split ';'
```

A missing result is not permission to modify PATH automatically. Confirm the installation location and update the environment deliberately.

## Safety and limitations

- Runtime Doctor reports what it can detect; it does not install, update, or uninstall tools.
- A detected executable does not guarantee that its service or project workflow works.
- Version compatibility must be checked against the relevant framework or tool documentation.
- Avoid sharing full environment dumps because PATH values can reveal usernames or internal directory names.
