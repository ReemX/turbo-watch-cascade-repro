# turbo watch cascade reproduction

Minimal reproduction for [vercel/turborepo#12087](https://github.com/vercel/turborepo/issues/12087).

`turbo watch` triggers cascading task restarts in deep dependency graphs, garbling the TUI (especially on Windows).

## Structure

```
packages/
  types, constants, utils      ← Layer 1 (no deps)
  auth, repository, swagger    ← Layer 2 (depends on L1)
  bootstrap, pagination,       ← Layer 3 (depends on L1 + L2)
  error-logging, messages
apps/
  backend                      ← Persistent dev (depends on all layers)
  frontend                     ← Persistent dev (depends on L1 + L3)
```

Each `build` script writes a timestamped file to `dist/`. The `dev` scripts are simple long-running Node processes.

## Reproduce

```bash
pnpm install
pnpm dev        # turbo watch dev — observe cascading restarts
pnpm dev:run    # turbo run dev — stable, no cascading
```

### Expected

With `turbo watch dev`, each task runs once. After all builds complete, the two dev servers start and remain stable.

### Actual

With `turbo watch dev`, build tasks complete and write to `dist/`, which the file watcher detects as changes, triggering restarts of dependent tasks. Each restart produces more `dist/` output, cascading through the graph. Tasks restart dozens of times in milliseconds before stabilizing.

On Windows, this cascade garbles the TUI output. On Linux, the terminal renders fast enough that the restarts are invisible, but they still happen (wasting build time).

`turbo run dev` does not have this problem — tasks run once, no file watching, no cascade.
