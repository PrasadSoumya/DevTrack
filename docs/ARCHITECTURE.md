# DevTrack architecture

## Phase 1 runtime

| Workspace | Responsibility | Local endpoint |
| --- | --- | --- |
| `@devtrack/client` | Next.js App Router renders the React UI with Tailwind CSS. Axios is available for API integration. | `http://localhost:3000` |
| `@devtrack/server` | Express owns application endpoints and business logic. `app.js` defines the app and `server.js` starts the listener. | `http://localhost:4000` |

Both workspaces use JavaScript and share the root npm lockfile. Phase 1 provides a static startup page and `GET /api/health`, which returns `200` with `{"status":"ok"}`. The Next.js rewrite forwards `/api/*` to the Express origin configured by `DEVTRACK_API_ORIGIN`. This gives browser code a same-origin API path during development and keeps application routes in Express.

## Planned authentication and access

Phase 2 will hash passwords with `bcryptjs`, normalize email addresses, validate request input, and return a consistent error shape. A short-lived JWT will use an `HttpOnly`, `SameSite` cookie with `Secure` in production. Write requests will check the request origin. Logout will clear the cookie, and a copied token can still be used until it expires. Document the session lifetime when the authentication configuration is implemented.

Issues will be private by default. Reporters may edit, assign, or delete their issues. An assigned registered user may read the issue and update its investigation stage and verification notes. Assignment uses an exact email match. The server will enforce these permissions in its queries, keep the user directory private, and preserve reporter-scoped audit history after an issue is deleted.

## Planned MongoDB and workflow

MongoDB will allocate issue references with an atomic counter and enforce uniqueness with an index. A central transition map will govern stage changes and require verification notes before an issue enters `Verified`. Issue mutations and audit entries will share a transaction. Phase 2 setup must document a local replica set or Atlas before transaction-backed features are implemented.

## Planned workspace UI

The workspace will use three panels, reusable components, responsive panel navigation, keyboard support, and real API data. Drag-and-drop is optional. Search, filters, sorting, Quick Actions, and accessible stage controls are covered in later milestones.
