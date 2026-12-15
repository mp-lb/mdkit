# MDKit

A toolkit for building integrated, feature rich markdown editor experiences.

Read [PRODUCT.md](PRODUCT.md) if you need to understand the product.

### Packages

- **`core`** - Browser-safe code: types, constants, schemas, pure functions. Safe to import anywhere including frontend.
- **`server`** - Node.js-only infrastructure: tRPC instance (`t`), logger, context types. Only import from backend.
- **`trpc`** - The tRPC router and procedures. Exports `createTrpcRouter` and `AppRouter` type.

Read the shared architecture philosophy in the `mplb/knowledge::frameworks/fssstack/code-style/README.md` (modular monolith).

### Related tooling

Shared tooling is developed in sibling checkouts under `~/Work`: Zapper (`zapper`) runs tasks, Forum (`forum`) provides `fm`, Tools (`tools`) provides ArcNet, and the FSS Stack and ArcNet guides in `mplb/knowledge` own setup conventions. When a change belongs in an owned dependency, inspect and update that source repository as needed, follow its `AGENTS.md`, then rebuild/relink the CLI or update the consuming dependency. Verify the command resolves to the intended build.

### Development

Manage running services and non-secret environment configuration as part of development. Rely on hot reload for ordinary edits; restart services for non-hot-reloadable changes or when diagnosing a broken process. Leave secret `.env` updates to the developer.

See [Zapper usage](docs/zapper.md) for starting/restarting services and viewing logs.

## Documentation

Read these before making changes:

- **[deployment-runbook.md](docs/tech/deployment-runbook.md)** - Production URLs and secrets checklist
- **[deployment-setup.md](docs/tech/deployment-setup.md)** - Project deployment setup and infrastructure notes
- **`mplb/knowledge::frameworks/fssstack/backend/README.md`** - Must use when adding or modifying environment variables; also for CRUD, errors, logging and events
- **`mplb/knowledge::frameworks/fssstack/code-style/README.md`** - For significant code changes
- **`mplb/knowledge::frameworks/fssstack/frontend/README.md`** - For frontend queries/mutations (tRPC)

This project has no dedicated Forum store or `.forum/` sync configuration. FSS Stack extensions are guides (`mplb/knowledge::frameworks/fssstack/extend/README.md` lists them).

## Project UI

Frontend packages: `apps/mdkit-testbench`, `apps/frontend`. Run component installation in the relevant package.

Installed shadcn component locations: `apps/mdkit-testbench/src/components/ui` (configuration: `apps/mdkit-testbench/components.json`, theme: `apps/mdkit-testbench/src/index.css`); `apps/frontend/src/components/ui` (configuration: `apps/frontend/components.json`, theme: `apps/frontend/src/index.css`).

## Validation

For small changes, run `zap t check` to run linting and typechecking. For bigger system level changes run that and also `zap t build` to check that all the builds still succeed.

The developer will do most of the manual testing.

You can test for debugging purposes but if there's auth its probably better to leave it to the developer.

Edit `AGENTS.md` and run `cp AGENTS.md CLAUDE.md`. Commit both files together.
