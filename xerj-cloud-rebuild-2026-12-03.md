# XERJ cloud-cheap embedding rebuild — 2026-12-03

Directive: the only embedding lane is the cloud cheap one. No local embedders. No pushes. Keep cluster green.

## Identity
- Active: `e84656762a41ad0091f48905693e30d81d603345ee4d8df7f84c52389940357c`
- Lane: `text-embedding-3-small` (1024 dims) via `http://127.0.0.1:8012/v1` → `https://opencode.ai/inference/go/openai/v1/embeddings`
- Old local identity (retired): `c7001f563b4524e6fee64bbd974f1fd0bcc87fdab6cfa7204153039f727033ab`

## Before → after
- `_cluster/health`: red, 66 unassigned → **green, 0 unassigned** (100% active shards).
- Rebuilt under cloud identity (counts verified):
  - `.xerj-memory-decisions` 142
  - `.xerj-memory-fleet` 92
  - `.xerj-memory-mvt` 10
  - `.xerj-memory-people` 11
  - `.xerj-memory-research` 33
  - `skills-current` 3044
  - `skills-semantic` 1483
  - `service-registry` 83 (json+ports, lexical --no-semantic, no identity file by design)
  - `ax-docs` 7283 (7288 exported passages; `text` synthesized from title/body/code/impl and re-embedded)
- Removed 82 `projects-fast-local-*` indices (58 red c7001f + 24 lexical), superseded by the fresh prefix.

## In progress
- `projects-fast-cloud`: background `xerj autoindex /home/mark/projects --prefix projects-fast-cloud --state-dir /home/mark/.xerj/autoindex/projects-fast-cloud --no-graph --workers 6`.
  - pid: `/tmp/opencode/xerj-projects-fast-cloud-rebuild.pid`
  - log: `/tmp/opencode/xerj-projects-fast-cloud-rebuild.log`
  - resume: `~/bin/xerj-projects-fast-cloud-resume` (no `--fresh`; the journal resumes)
  - 82 dataset indices created; 26,065 docs committed at handoff (3.3%, ETA ~1h40m, 0 errors).

## Shim hardening
`~/bin/go-embed-proxy.py`: upstream concurrency cap (`GO_EMBED_MAX_CONCURRENT`, default 2) and bounded retry/backoff on 429/5xx honoring Retry-After (`GO_EMBED_MAX_RETRIES`, default 8), broken-pipe swallowed. Backup: `go-embed-proxy.py.bak-20261203-pre-retry`. A 20-worker run previously aborted at 3% on HTTP 429.

## Cutover (root)
Consumer scripts (`~/bin/xerj-reindex`, `~/bin/hindsight-watch`, `~/bin/fleet-audit-loop`, `~/bin/hindsight-nightly-improve`), `~/AGENTS.md`, and old state dirs still name `projects-fast-local`. Repoint to `projects-fast-cloud` and `~/.xerj/autoindex/projects-fast-cloud` after `projects-fast-cloud` verification. `.mcp.json` unchanged.
