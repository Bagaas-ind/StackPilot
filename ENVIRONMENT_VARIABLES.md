# Environment Variables

This page records the environment override currently documented for StackPilot. It is intentionally limited to variables with a defined behavior.

## `STACKPILOT_DB_HOST`

Overrides the host used by Database Manager TCP reachability checks.

- **Default:** `127.0.0.1`
- **Purpose:** Check conventional database ports on a chosen host instead of loopback.
- **Effect:** Changes the destination host for the reachability probes only.
- **Does not:** Configure database credentials, change database server settings, or prove that a reachable service is healthy.

### PowerShell

```powershell
$env:STACKPILOT_DB_HOST = "127.0.0.1"
```

### Command Prompt

```cmd
set STACKPILOT_DB_HOST=127.0.0.1
```

Replace the example value only with a host you are authorized to inspect. Environment variables set this way apply to the current shell session and its child processes.

## Reporting configuration issues

When reporting a problem, include the operating system, StackPilot version, the selected host (redact internal details where needed), and the exact diagnostic message. Do not include passwords, access tokens, connection strings, or other secrets.
