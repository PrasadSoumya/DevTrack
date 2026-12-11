# Manual Code0 checkpoints

Use each prompt in Code0 when its milestone is ready. After reviewing the answer, record the date, the code or evidence reviewed, the actual findings, and the decisions or changes you made. The architecture checkpoint is complete. The remaining four checkpoints are pending.

## 1. Architecture and setup — Phase 1

> Review the Phase 1 DevTrack working tree, especially the two npm workspaces, the Next.js `/api/*` rewrite, the Express health endpoint, and the architecture and setup docs. Check package boundaries, the local developer workflow, and how the planned access model fits the design. Cite files and flag any issues that should block milestone approval.

On 2026-12-11, the candidate reviewed the Phase 1 baseline and approved the separate Next.js and Express workspaces, their dependency management and responsibilities, the environment configuration and Git hygiene, and the architecture and setup docs. The review confirmed the production build and both direct HTTP smoke checks. Sign-off required a check through the Next.js rewrite and a final Git review.

Phase 1 work covered Windows preflight, npm workspace scaffolding and installation, the startup page and API health route, and setup and architecture documentation. During verification, Express used its defaults when the optional `.env` file was absent. Next.js generated `client/AGENTS.md` on startup, and the Git inventory exposed it as untracked. The ignore rules now cover that generated file and local AI tooling directories.

PowerShell requested `http://localhost:3000/api/health` and confirmed HTTP `200` with JSON `{"status":"ok"}` through the Next.js rewrite to Express. The README distinguishes the verified Node.js 22.16.0 environment from the recommended Node.js 24 setup. The [progress log](PROGRESS.md) records the final verification.

## 2. REST API and authorization — Phase 3

> Review the implemented issue routes, validation, authorization queries, and stage transition coverage. Check reporter, assignee, and unrelated-user access against the documented rules. Cite the relevant handlers and tests, and identify missing cases.

## 3. MongoDB consistency — Phase 3

> Review issue reference allocation, the unique index, transactions for issue changes and audit records, and the MongoDB setup instructions. Check concurrent creation, transaction failures, and audit history after deletion. Cite the implementation and tests.

## 4. Debugging and error handling — Phase 5

> Review the captured reproduction, observed output, and affected files for this integration failure. Trace it through the client request and Express response. Identify the likely cause, the smallest fix, and a check that would catch a recurrence.

Use an actual failure and include its reproduction and output when one is available.

## 5. Testing and refactoring — Phase 8

> Review the Jest and Supertest suites, Postman checks, and the code they cover. Identify gaps in authorization, workflow rules, error handling, and user-facing states. Flag refactors that would make the tested behavior easier to maintain, with file references.
