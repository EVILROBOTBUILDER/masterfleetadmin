---
description: Bind today's model roster to agent slots
---
Read fleet/roster/today.json. Validate: date is today; models list non-empty; every model id
exists in ~/.config/opencode/opencode.jsonc providers. Any failure = DEGRADED: warn mark, no
dispatch. Otherwise execute ROSTER BINDING from your charter, log to fleet/state/binding.log,
print the binding table, benches, and budget caps. Dispatch no work.
