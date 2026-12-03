# Master Fleet Admin

Root orchestrator's working directory and default worktree for the Jumex AI Fleet.

One owner per fact class: durable decisions/conventions live in fleet-control (git) + XERJ/Hindsight, NOT here.
This workspace holds: session ledgers, audit specs, reports, notes.

Mark's standing orders:
- 30-min usage + bad-request check
- never touch OTL/Unity (Mark's lane) — STOP on the game orchestrator
- subagent lanes: muse-spark-1.3-contributor (heavy/plan), hy4-flash (good-coder = slot-a), iceman-contributor-free (fast/light = slot-b), flint-v1.1:free (reviewer)
- worktrees: managed lane trees at ~/.local/share/opencode/worktree/6ef5c5/lane-{local,muse,hy4} (branches agent/local|muse|hy4) — reuse them for subagent work; commit on the lane branch, never a throwaway tree
- factory changes via cloud spec (Mark's word)
- memory (small-context lanes): Hindsight auto-injects recalled observations for this bank (1200-token cap, re-injects every 5 turns; new workspaces load it at plugin init, long-running ones need a restart); for a Jev-ranked digest of what matters now run `~/bin/memory-feed "<task>"` (live band first)
