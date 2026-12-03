# Proposed register: merge duplicate factory-watch rows

Apply to: `/home/mark/projects/fleet-control/hive/truth/NAMED-AUTOMATION.md`
(move the four appended rows into the main table, drop the duplicate).

Replace the `factory-watch` row's automation cell with the canonical name
and delete the trailing `daily-factory-watch` row (same
`aut_21f8802bf001yGt3QzRaibf5GQ`):

| Automation | Host / schedule | What it does | Naming record |
|---|---|---|---|
| `factory-watch` (OpenCode automation `aut_21f8802bf001yGt3QzRaibf5GQ`) | dam, daily 06:00 America/Edmonton | watches llama.cpp/HF/peer models and tricks; queues factory canaries; publishes stats for Bob/devs | Mark 2026-11-27: "this is now part of your job. everyday looking for new models, new fixes, new llama tricks and methods and making the factory get them right" |
| `hornet-hourly-report` (OpenCode automation `aut_228c204e90014Ci6Yb3w1gX8Oz`) | dam, hourly | writes hornet audit to inbox | Mark 2026-11-03: hornet hourly report chain (AGENTS); recorded 2026-12-03 per audit gap |
| `usage-30min-check` (OpenCode automation `aut_2392cd8da001qG3zb98uz3BTzF`) | dam, every 30 min | usage + bad-request check; reports to Mark | Mark 2026-12-03: 30-min standing order |
| `game-25min-check` — CANCELLED (OpenCode automation `aut_2396b8325001bkSkQwcgVFGg5r`) | dam, was every 25 min | game-orchestrator check-in | Mark 2026-12-03: 25-min standing order — CANCELLED 2026-12-03 per Mark ("stop game dev") |

Then delete the four orphan `| ...` rows at the file end (including the
duplicate `daily-factory-watch` line). No semantic change beyond
de-duplication; game row kept as CANCELLED record, not deleted.
