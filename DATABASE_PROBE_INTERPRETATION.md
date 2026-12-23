# Database Probe Results

StackPilot's Database Manager combines local executable discovery with bounded TCP reachability checks. These are separate observations and should be interpreted separately.

## What each result tells you

| Observation | What it establishes | What it does not establish |
| --- | --- | --- |
| Client detected | A supported command-line executable was found on PATH. | A database server is running or reachable. |
| TCP open | A TCP connection to the configured host and port was accepted. | The service is a database, accepts credentials, or can execute queries. |
| TCP closed / failed | The connection could not be established during the probe. | The database is permanently unavailable; firewall rules, startup state, or routing may be responsible. |
| Client missing | The executable was not detected on PATH. | The database server is absent. |

## Default probe targets

The current local checks use these conventional ports:

- MySQL / MariaDB: 3306 and 3307
- PostgreSQL: 5432
- MongoDB: 27017
- Redis: 6379

SQLite is file-based and is not checked through a server port. MySQL and MariaDB may use the same port, so a TCP result cannot identify which product is listening.

## Safe interpretation

1. Treat results as diagnostics, not a health certification.
2. Confirm the intended host and port with the database administrator.
3. Use the database's own client or monitoring tools for authentication and query checks.
4. Never paste credentials into diagnostic output or issue reports.
5. Do not expose a database port publicly just to make a local probe succeed.

## Scope

The manager is intended to be read-only. A reachability probe should not create, modify, or delete database objects and should not send database credentials or SQL statements.
