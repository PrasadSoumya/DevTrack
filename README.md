# DevTrack

An engineering issue investigation workspace built using Next.js, Express.js, Node.js and MongoDB.

Report. Investigate. Verify.

## Local setup

Run these commands from the repository root in PowerShell. Node.js 24 is recommended for development. The Phase 1 build and smoke checks were verified on Windows with Node.js 22.16.0 and npm 10.9.2. Node.js 24 was not part of that verification.

```powershell
npm.cmd install
```

Start the API and client in separate PowerShell terminals.

```powershell
npm.cmd run dev -w @devtrack/server
```

```powershell
npm.cmd run dev -w @devtrack/client
```

Open [the client](http://localhost:3000) and [the API health endpoint](http://localhost:4000/api/health). Next.js forwards requests under `/api/` to Express, so the health endpoint is also available at `http://localhost:3000/api/health`.

Both packages have local defaults. To override them, use `server/.env` for `PORT` and `client/.env.local` for `DEVTRACK_API_ORIGIN`. The `.env.example` files show the defaults. Change the API origin to match any custom server port. MongoDB setup begins in Phase 2.

## Verification

```powershell
npm.cmd run build -w @devtrack/client
```

With both development processes running, check the API and client from a third terminal. All three calls should return `200`. Both health URLs should return `{"status":"ok"}`.

```powershell
(Invoke-WebRequest -UseBasicParsing http://localhost:4000/api/health).StatusCode
(Invoke-WebRequest -UseBasicParsing http://localhost:3000).StatusCode
$health = Invoke-WebRequest -UseBasicParsing http://localhost:3000/api/health
$health.StatusCode
$health.Content
```

## Project notes

- [Architecture](docs/ARCHITECTURE.md)
- [Milestones and verification](docs/PROGRESS.md)
- [Manual Code0 checkpoints](docs/CODE0_USAGE.md)
