// Node's `--test` runner loads the built worker (dist/server/index.js)
// directly, outside any Cloudflare runtime. That bundle statically imports
// `cloudflare:workers` (via db/index.ts, now that the contact form actually
// persists to D1) — a scheme only `workerd` understands. This loader hook
// resolves that one specifier to a minimal stub so the module graph can
// load under plain Node; the tests below never call a route that touches
// the database, so an empty `env` is enough.
export async function resolve(specifier, context, nextResolve) {
  if (specifier === "cloudflare:workers") {
    return { url: "cloudflare-workers-shim:env", shortCircuit: true };
  }
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (url === "cloudflare-workers-shim:env") {
    return {
      format: "module",
      shortCircuit: true,
      source: "export const env = {};",
    };
  }
  return nextLoad(url, context);
}
