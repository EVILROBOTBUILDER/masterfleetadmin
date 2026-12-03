# Fleet health + optimization audit — 2026-12-03

Scope: read-only-first audit of dam (+nest via ssh). No files outside this
worktree were modified. All claims checked against live state, not memory.

## 1. OpenCode / OMP / Pi config health

- OpenCode providers healthy. `opencode-go` modelIDs live:
  beam-contributor, claude-haiku-5-5, deepseek-v4.1-flash, glm-5.3-flash,
  gpt-6-luna, iceman-contributor-free, hy4-flash, mimo-v2.6-flash,
  muse-spark-1.3-contributor, qwen3.8-flash (+embeddings/jev).
  `opencode-go-botspace` mirrors the same set (10 chat models) — the
  2026-12-03 provider cleanup holds. No `-free` retirees remain in config.
- Historical log noise only: `opencode-go/hy4-flash-free` and game-lane
  `tidepool/seaglass-alpha-free` "Model unavailable" errors (2026-11-30/12-01)
  predate the cleanup/retirements. No such errors for live models in the
  last 24h except the ornith bug below.
- **BUG (live-verified): OMP `coding-local` references an unresolvable model.**
  `~/.omp/agent/config.yml:20`:
  `coding-local: llama-swap/ornith-1.5-27b-a3b-coderx:high`.
  Pi `thinkingLevelMap` for ornith maps `high → None`
  (only `medium → medium`, `off → off`). Live failure in
  `/home/mark/.local/share/opencode/log/opencode.log` 2026-12-02T00:55:43Z:
  `ModelUnavailableError: llama-swap/ornith-1.5-27b-a3b-coderx:high`
  (session ses_dcbbff264ffeKYkJlfo8GEk2lT).
  OpenCode side agrees: non-vision ornith defines only variant `off`,
  so `:high` resolves nowhere.
  Fix proposed in `proposals/omp-coding-local-fix.md` (one line, `:high` → `:medium`).
  NOT applied — home-config change left for the parent to apply + verify.
- OMP neighbours checked sane: `coding-vision-local cybertiel:high` valid
  (cybertiel `high → xhigh`); `reasoning-local nemotron-30b-a3b` bare is
  correct (non-reasoning model, no thinking map).
- Low-priority stale: Pi `modelOverrides` still list
  `muse-spark-1.2-contributor` (both opencode-go and botspace) but no
  provider ships a 1.2 model anymore. Harmless (override for a nonexistent
  id); suggest pruning on the next Pi sync, not now.
- Flag, no action (game lane): OMP `mcp.json` still mounts
  `/home/mark/Games/OTL-Unity-build/mcp/otl_server.py`. Mark stopped game
  dev — whether to disable that mount is Mark's call; I did not touch it.

## 2. Factory config coherence (roster vs extra.d vs OpenCode vs Pi)

- Dam main `llama-swap.yaml`: 7 models. `extra.d/`: 18 files, 29 models.
  Total 36 — matches the "36 profiles" roster claim.
- OpenCode `provider.llama-swap.models`: 36 keys, exact match to factory
  set (incl. whisper, qwen3-tts, zonos3-tts, granite-embed/rerank).
- Pi `llama-swap`: 31 models — the 5 missing are exactly the non-text
  lanes (qwen3-tts, whisper, zonos3-tts, granite-embed, granite-rerank).
  Verdict: intentional text-only Pi surface, NOT drift. No change.
- Nest `llama-swap-nest.yaml`: embed + qwen3.5-4b-mtp + vision lanes;
  note nest router runs from `~/projects/bots-fleet/...` while dam runs
  from `~/projects/fleet-control/...` — pre-existing path asymmetry,
  both live, not touched.

## 3. Engine / router parity (brief re-verify)

- Dam: `llama-swap --version` = v278 (c86d913); live `llama-server`
  process is `llama-engine-12916-e5cd6e34b` (inkling-2-mini-iq3s on :11547).
- Nest (ssh): `llama-swap --version` = v278 (c86d913);
  `llama-engine-12916-e5cd6e34b/llama-server --version` =
  `1.1.0-dev (build 12916, commit e5cd6e34b)`; nest router live since Dec01.
- Factory `/v1/models` could not be listed (API key required) — parity
  verified via binaries + live processes instead. Hold stays closed.

## 4. Named-automation register drift

- Confirmed duplication in
  `/home/mark/projects/fleet-control/hive/truth/NAMED-AUTOMATION.md`:
  `factory-watch` and `daily-factory-watch` are the SAME OpenCode
  automation (`aut_21f8802bf001yGt3QzRaibf5GQ`), listed twice.
  The 2026-12-03 appended rows also sit outside any table section
  (raw `| ...` rows after the audit paragraph).
- I did NOT edit fleet-control (out of my worktree). A cleaned,
  de-duplicated register is proposed in
  `proposals/named-automation-register.md` for the parent to apply.
- No automation was added, removed, enabled or disabled by me.

## Changes made (this worktree only)

- Added `audits/2026-12-03-fleet-health.md` (this file).
- Added `proposals/omp-coding-local-fix.md` + `proposals/named-automation-register.md`.
- No deletions, no game-lane contact, no pushes.
