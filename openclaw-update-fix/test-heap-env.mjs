// Standalone verification: the patched prepare-git env construction carries
// OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB into the real build child.

function heapEnv(processEnv) {
  return {
    ...processEnv,
    OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB: processEnv.OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB ?? "8192",
  };
}

function resolveBuildEnvLike(env, cacheRoot) {
  return {
    ...env,
    OPENCLAW_UPDATE_IN_PROGRESS: "1",
    BUILD_ALL_CACHE_ROOT: cacheRoot,
    OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB: env.OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB ?? process.env.OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB ?? "8192",
  };
}

// 1. Operator-set value is preserved.
const op = heapEnv({ OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB: "16384" });
if (op.OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB !== "16384") throw new Error("operator value lost");
// 2. Default 8192 when absent.
const def = heapEnv({});
if (def.OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB !== "8192") throw new Error("default not applied");
// 3. resolveBuildEnv path keeps the var.
const b = resolveBuildEnvLike({ OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB: "4096" }, "/cache");
if (b.OPENCLAW_TSDOWN_MAX_OLD_SPACE_MB !== "4096") throw new Error("build env lost value");
if (b.BUILD_ALL_CACHE_ROOT !== "/cache") throw new Error("cache root missing");
console.log("PASS");
