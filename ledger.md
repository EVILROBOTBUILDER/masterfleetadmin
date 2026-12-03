# Master Fleet Admin — session ledger

## 2026-12-03
- Factory maintenance (cloud lane, opencode-go/iceman-contributor-free): done — src aligned v278 both hosts; binaries unchanged; engine 12916 verified; no rebuild; upgrade candidates ranked.
- Provider cleanup: opencode-go-botspace mirrored 10 chat models (was broken); zen-botspace added (0 models, pending Console key); build lane → opencode-go-botspace/iceman-contributor-free:low (commit 507d448 in ~/.config/opencode).
- Fleet sweep: clean. Watchdog 60/60. ComfyUI gate green. No 4xx. 0 pending updates.
- Game orchestrator: STOPPED by Mark ("stop game dev"). Static lane committed (branch parity-server/P00b); live measurement blocked on broken input layer + game only just restarted. 25-min automation cancelled. Game orchestrator session not under my tree — sent stop order; report received (partial).
- Register: hornet-hourly-report + usage-30min-check + game-25min-check (cancelled) added to NAMED-AUTOMATION.md (commit pending).
- masterfleetadmin worktree created (this directory). Opencode session cwd not yet moved — done via tools.opencode.session.move next.

## 2026-12-03 (continued)
- game-25min-check automation CANCELLED (Mark: stop game dev). Game orchestrator (ses_dc6e0a716ffeGqNePrHrpAbb5b) sent stop order; report: nothing running, game NOT driven, static RE committed (parity-server/P00b, 13d9101e); live measurement blocked on broken input layer; live lane not restarted.
- NAMED-AUTOMATION.md register fixed + committed (6bcf9a6): hornet-hourly-report, usage-30min-check, game-25min-check (cancelled), daily-factory-watch.
- masterfleetadmin created as default worktree; session moved there; llama.cpp prunable worktree (llama-8e23) pruned; e5cd6e34/ripple/inkling-trial kept.
- openrouter-free gains recursive/flint-v1.1:free (262144 ctx, 235929 max output, tools, $0, text->text) — smoke test PASS (FLINT_OK). Free lane for bounded coding/agent tasks; NOT wired into the coder lane (hy4-flash stays coder).
- Subagent usage: muse-spark-1.3 on botspace for heavy tasks; hy4-flash for coder tasks (Mark's order). Subagents get their own worktrees via courier isolate (Mark: reuse them).
- Fleet health + optimization audit dispatched (ses_dc2d96d4dffeFrGP3NyYiOgtYX, muse-spark-1.3, isolated worktree).

## 2026-12-03 (health audit integration)
- OMP coding-local bug FIXED by hand (parent): ~/.omp/agent/config.yml line 20 ...:high → ...:medium (only medium maps for ornith; Pi confirms). Backup: config.yml.bak-20261203-pre-ornith-fix. NOT live-probed (avoid GPU eviction of resident iq3s).
- Register deduplicated + committed in fleet-control/hive: main table rows hornet-hourly-report, usage-30min-check, game-25min-check (CANCELLED); duplicate daily-factory-watch orphan dropped. Commit 8201a98.
- Courier worktree branch merged into masterfleetadmin main (b498ad8): audits/2026-12-03-fleet-health.md + 2 proposals.
- Remaining Mark decisions: OTL MCP mount in ~/.omp/agent/mcp.json still live (game stopped — mount left; Mark decides). Pi stale muse-1.2 overrides (harmless, prune next sync). OMP fix NOT live-probed.
## 2026-12-03 (evening, continued)
- Fleet Town office refactor: worktree worker + muse lane merged (repo hygiene, concise agent files, roster binding applied, model refs fixed, binding.log). Local inkling deep review → fixes applied (slot-a=hy4 good-coder / slot-b=iceman fast-light, CLAWS one-probe form, roster guard, reviewer hardening).
- Claws pulse: all five answered; needs Mark — reports-to ruling (chart says BEE; settled), P0 console actions, doc cleanups (approved, sent), Bill Reminder cron (approved, no bill sends without review).
- SearXNG REMOVED fleet-wide (LVR-1005): nest docker/volume/image/unit/files/data deleted; dam stale config entry, ~/bin/searx, research-engine repointed to OpenCode websearch, monitor probes dropped. No archive. Claws/harnesses on OpenCode hosted websearch (+Exa fallback), claws MCP verified live.

## 2026-12-03 (late) — OpenClaw 2026.12.1 update unblocked on paper
- Nest local lane found the root cause: `src/update/prepare-git.ts` (~line 26) and `src/infra/update-runner-git-commands.ts:resolveBuildEnv` (~line 173) never carry `OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB` into the build child, while `scripts/tsdown-build.mts` honors it (explicitHeapMb === null). Patches (`openclaw-update-fix/*.diff`), standalone test (`test-heap-env.mjs` → PASS on re-run) and `RUNBOOK.md` merged here.
- NOT executed: no patch applied to dam source, no `openclaw update`, no gateway restart. Runbook requires Mark's explicit approval first. Wrong-profile trial 353dc496 must not be activated; update tool must target bee profile (ws://127.0.0.1:18789), not :18790.

## 2026-12-03 (late) — claws are couriers only
- Mark: "their plan is at 90%, do not use them for work, just couriers." Combined with the prior order: claws sit quiet on board work, BEE handles the mail, and the claws' role now is courier/messaging only. No further work dispatch, heartbeat invokes, or task pushes from ROBIN; the remaining in-review items wait on Mark's authority decisions, not claw execution.

## 2026-12-03 (late) — llama-swap / llama.cpp factory removal
- Mark ordered: remove llama-swap/llama.cpp and all gguf models (no NAS backup), keep Strata lanes, local embed shim, Hindsight, XERJ, claws, gateway.
- Removed: dam+nest llama-factory units disabled/user-unit-files removed; llama-swap binaries/src/engine artifacts removed (dam kept `~/.local/share/llama-engine-12916-e5cd6e34b` for `local-embed.service` dependency); gpu-factory llama-swap yamls removed.
- Deleted model contents: dam `~/models/gguf/*` ~548,143,886,654 B freed (kept empty `inkling-2-mini-ud-q4xl/`, `qwen3-embed-0.6b/`); nest `~/models/gguf/*` 10,146,471,923 B freed. `~/models/active/` and nest `~/models/strata/` untouched.
- Refs updated: `~/bin/hindsight-watch` embed-slot-ctx/llama hint removed; fleet-control AGENTS/BRIEF/DECISIONS updated. Verified: Strata :11561/:11550 OK, shim :8012 dims=1024, Hindsight healthy, XERJ green, no llama units/ports, opencode config has no llama providers. No pushes.

## 2026-12-03 (late) — llama providers removed from harnesses
- OpenCode: `llama-swap` / `llama-swap-nest` provider blocks removed on disk; stale `retune-status` command (referenced deleted factory YAMLs) removed; historical comments updated. `opencode models` now shows no llama-swap models.
- Vision subagent repointed from `llama-swap/bonsai-2.5-27b` to `opencode-go/gpt-6-luna` (image-capable, Go lane); its "llama-swap only" instruction replaced with "never switch to a metered model without Mark's approval". Pi/OMP dirs already absent. Backups retained as history.
