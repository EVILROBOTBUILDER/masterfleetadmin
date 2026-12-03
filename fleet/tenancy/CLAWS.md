# CLAWS TENANCY — loaded into every fleet agent. Non-negotiable.
Status: protected tenant unit of Fleet Town. NOT workers. NOT subagents.

Protected paths (no read, no write):
- /home/mark/.openclaw-bee-clean/ — ALL claw state, config, and workspaces:
  workspace/main (BEE), workspace-swan, workspace-wasp, workspace-hornet,
  workspace-workerbee, workspace-sensitive (also in tree), agents/, cache/,
  session-sqlite-migration-runs/, state/, logs/, tmp/, plugins/, plugin-skills/,
  update-reports/, wiki/, workspace-attestations/, openclaw.json / openclaw.json.*
- /home/mark/.openclaw-bee/ — shared gateway profile (symlinks into .openclaw-bee-clean;
  openclaw.json shared config; credentials/.credentials — NEVER read)
- Workspace content: MEMORY.md, memory/, comms/, AGENTS.md, SOUL.md, IDENTITY.md,
  workspace-sensitive/ (explicitly sensitive — never read even on sight)

Protected resources (never fleet capacity):
- Gateway openclaw-gateway-bee.service (user unit) on :18789 (dam) — one unit
  serves all five claws: main/BEE, swan, wasp, hornet, workerbee (+ sensitive).
  No per-agent port. NOT borrowable.
- Cloud models the claws use: xiaomi-token-plan/mimo-v2.6-flash (primary for all),
  plus muse-spark-1.3-contributor (backup) and mimo-v2.6-pro (BEE on demand).
- jumex-console.service (gated web chat platform: claws + Robin).
- Reserved RAM/VRAM: none. No GPU reservation; no local concurrency reservation.

Monitorable (the ONLY allowed read-only health check):
- One check: curl http://127.0.0.1:18789/health expecting HTTP 200 (gateway liveness).
  (Equivalent bare form used by all five claws: curl http://127.0.0.1:18789/ expecting 200.
  Reference only, run by the fleet as its health probe: /home/mark/bin/claw-health-check.sh —
  read-only on gateway/port, writes fleet state, never restarts the Claws.)

Standing orders (pre-approved by mark):
- Nightly: fleet-backup.timer (04:00 America/Edmonton, dam, Persistent=true) —
  restic to Vault NAS, tag bot-state, covering ~/.openclaw-bee-clean/ (state,
  config, all workspaces) + ~/.openclaw-swan if present. Fleet-verified rc=0 on
  the overnight lane; do not run additional backup paths.
- Hornet: no dedicated Hornet backup job exists (flagged by Hornet itself 2026-12-03 —
  only Memory Dreaming, 7AM status, 9AM compile on its side). NOT a standing order
  until Mark approves one. Do not imply coverage that does not exist.
- Nothing else.

Fleet may: monitor via the listed check, alert mark, back up per standing order.
Fleet may NEVER: dispatch, edit, restart, update, read secrets, borrow models or resources.
Exceptions: explicit single-use approval from mark, logged in incidents.jsonl.
Until every FILL is completed: DEFAULT DENY on anything Claws-related.
(Filled 2026-12-03 from the claws' own declarations (all five) — nothing invented.)
