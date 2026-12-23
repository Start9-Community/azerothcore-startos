# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Two flavors share the `azerothcore` id on long-lived branches:** `main` (vanilla, upstream's prebuilt images) and `playerbots` (the mod-playerbots fork, built from source). Port a shared change to both branches, and never give a flavor its own id: the shared id is what lets a user switch flavors in place and keep their world and characters.
- **Keep `store.json`'s shapes `z.looseObject`.** After a flavor switch the file carries the other flavor's keys, and a strict shape deletes them on the next write.
- **Don't reduce `dbConnect` (`utils.ts`) to one host.** An action does not share the daemon's loopback, so `127.0.0.1` alone fails there; it falls back to the container IP, then the OS IP.
