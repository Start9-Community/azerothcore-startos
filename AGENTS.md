# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Two flavors share the `azerothcore` id on long-lived branches:** `main` (vanilla, upstream's prebuilt images) and `playerbots` (this one: the mod-playerbots fork, built from source via `Dockerfile.playerbots`). Port a shared change to both branches, and never give a flavor its own id: the shared id is what lets a user switch flavors in place and keep their world and characters. `FREE_DISK_SPACE: true` stays on in all four build callers here, for the source build; don't mirror it onto `main`.
- **Keep `store.json`'s shapes `z.looseObject`.** After a flavor switch the file carries the other flavor's keys, and a strict shape deletes them on the next write.
- **Don't drop the `create-dbs` oneshot or align the two `AC_UPDATES_ENABLE_DATABASES` values.** The fork's auto-create makes only the first database, so `db-import` needs the other three created first. `dbimport` gets the bitmask `15` (all four databases) plus `AC_FORCE_CREATE_DB`, and the long-running servers get `0`, so they never migrate the schema out from under the importer.
- **Adding a module is four edits.** Pin it in `Dockerfile.playerbots` (modules compile in), add its default to `MODULE_DEFAULTS` in `utils.ts`, map it to its `AC_*` flag in `main.ts`, and add the toggle to `configureModules.ts`. The env name is the module's config key with camelCase split by underscores, and the value type is not uniform: `IndividualXp.Enabled` takes `true`/`false` where the rest take `1`/`0`.
- **Don't reduce `dbConnect` (`utils.ts`) to one host.** An action does not share the daemon's loopback, so `127.0.0.1` alone fails there; it falls back to the container IP, then the OS IP.
