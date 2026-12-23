# Framework installer compatibility

StackPilot provides guided setup commands; it does not bundle every framework runtime. Availability depends on the local tools and upstream project generators.

| Ecosystem | Workflow | Required local tools |
| --- | --- | --- |
| PHP | Laravel | PHP and Composer |
| PHP | CodeIgniter 4 | PHP and Composer |
| PHP | Symfony | PHP and Composer |
| JavaScript | React, Vue.js, Next.js, Express.js | Node.js and npm |
| Python | Django, Flask, FastAPI | Python and pip |
| Java | Spring Boot | Java and `tar` |

## Important distinctions

- A successful prerequisite check confirms that an executable was detected, not that every version or extension is compatible.
- Framework generators may download dependencies and therefore generally need internet access.
- Python starter workflows use a project-local virtual environment.
- Spring Boot setup currently requests Java 17 from Spring Initializr.
- Application Generator has separate requirements: its backend needs PHP 8.2+ and Composer 2.x; its frontend needs Node.js and npm.

## Before reporting a compatibility issue

Include the operating system, runtime versions, selected workflow, exact command, and the first complete error message. Remove credentials and personal paths where they reveal private information.

Always verify generated projects with the framework's own test and build commands. A successful scaffold operation is not a production-readiness guarantee.