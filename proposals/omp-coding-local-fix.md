# Proposed fix: OMP coding-local unresolvable variant

File: `~/.omp/agent/config.yml`, line 20.

Evidence: Pi `thinkingLevelMap` for `ornith-1.5-27b-a3b-coderx` maps
`high → None`; live `ModelUnavailableError` for
`llama-swap/ornith-1.5-27b-a3b-coderx:high` on 2026-12-02
(session ses_dcbbff264ffeKYkJlfo8GEk2lT).

```diff
-  coding-local: llama-swap/ornith-1.5-27b-a3b-coderx:high
+  coding-local: llama-swap/ornith-1.5-27b-a3b-coderx:medium
```

Why `:medium`: it is the only reasoning level Pi maps for ornith
(`medium → medium`). Bare id would also resolve but drops the explicit
reasoning effort the lane wants.

Verify after apply: run one cheap coding-local probe and grep
`opencode.log` for `ornith.*:high` / `ModelUnavailableError` absence.
Rollback: single line revert.
