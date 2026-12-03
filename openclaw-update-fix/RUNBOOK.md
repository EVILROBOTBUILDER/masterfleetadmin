# OpenClaw 2026.12.1 harness update — bee profile runbook (no execution performed)

Status: pre-flight design. Nothing was executed. Do not run this until the heap-env patch
is applied to the dam source (see below) and Mark explicitly approves the update.

Live gateway: OpenClaw 2026.11.8 (5e5ecba), sealed release dir ~/openclaw-2f47962,
systemd user unit openclaw-gateway-bee.service, health :18789/health = 200.
Rollback release 66f9d979 retained (4.7 GB).

## Pre-flight checks (read-only)
- Confirm live health: `curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:18789/health` → 200
- Confirm bee profile config: /home/mark/.openclaw-bee-clean/openclaw.json (NOT /home/mark/.openclaw/openclaw.json)
- Confirm update tool targets: `ws://127.0.0.1:18789` (bee gateway), NOT the wrong-profile ws://127.0.0.1:18790 pointing at
  /home/mark/.openclaw/openclaw.json (a non-bee profile; that path failed ECONNREFUSED)
- Verify the prepared 2026.12.1 trial release in ~/.openclaw/git-install/releases/353dc496-... is wrong-profile;
  do NOT activate it as-is. Rebuild with correct profile.

## Apply heap-env patch (requires Mark approval)
Patch files in this worktree:
- openclaw-update-fix/heap-env-fix.diff (prepare-git.ts: carry OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB into the real build child)
- openclaw-update-fix/resolve-build-env.diff (resolveBuildEnv: carry the same var)
Root cause: src/update/prepare-git.ts (env construction, ~line 26) and
src/infra/update-runner-git-commands.ts resolveBuildEnv (~line 173) never set OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB,
while scripts/tsdown-build.mts honors it (scripts/lib/tsdown-heap-budget.mts). explicitHeapMb === null.
Local proof: node openclaw-update-fix/test-heap-env.mjs → PASS (operator value preserved, default 8192, resolveBuildEnv carries).

## Correct update invocation (design, not executed)
- Target: 2026.12.1 (git target / sha bb92a421e692), channel dev, bee profile config.
- Command shape: run the update from the dam source checkout with the bee config profile:
    OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB=8192 \
      openclaw update --target git:<sha> --channel dev \
      --config /home/mark/.openclaw-bee-clean/openclaw.json
  (verify exact CLI flags against src/update/run.ts + src/update/target.ts before running; the wrong-profile
  config path and ws://127.0.0.1:18790 target must NOT be reused.)
- API/health target: 18789 (live gateway), not 18790.

## Verification checks (after update, read-only)
- `curl http://127.0.0.1:18789/health` → 200
- `systemctl --user status openclaw-gateway-bee.service` → active
- Gateway version check via openclaw status / health (expect 2026.12.1)
- Channels check (openclaw status channels) — must not report ECONNREFUSED

## Rollback steps
- Stop new release: `systemctl --user stop openclaw-gateway-bee.service`
- Restore sealed release dir ~/openclaw-2f47962 (2026.11.8) or re-point to retained rollback 66f9d979
- Restart: `systemctl --user start openclaw-gateway-bee.service`
- Verify health 200 on 18789

## Risks
- Wrong-profile trial release must not be activated as-is.
- Heap var default 8192 is the build floor; operator may raise.
- No gateway restart or live openclaw update executed in this task.
