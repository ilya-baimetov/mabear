import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";

const RAPIER_BASE64_WASM_RE = /[A-Za-z0-9_$]+\.toByteArray\("AGFzbQ[A-Za-z0-9+/=]+"?\)/;

/**
 * Pure source transform that strips Rapier's ~4.1 MB base64-inlined WASM call in `FC()`
 * and replaces `{ module_or_path: oC.toByteArray("AGFzbQ...") }` with a URL expression
 * so `wasm-bindgen`'s async `__wbg_init` instantiates via `fetch` + `WebAssembly.instantiateStreaming`.
 */
export function transformRapierSource(code: string, urlExpr: string): string | null {
  if (!code.includes("AGFzbQ")) return null;
  const match = RAPIER_BASE64_WASM_RE.exec(code);
  if (!match) return null;
  return `${code.slice(0, match.index)}${urlExpr}${code.slice(match.index + match[0].length)}`;
}

/**
 * Vite / Rolldown plugin that replaces base64-inlined `@dimforge/rapier3d-compat` WASM
 * with an external `.wasm` asset fetched via streaming instantiation (main + Web Worker).
 */
export function rapierWasmPlugin(): Plugin {
  if (process.env.VITEST) {
    return { name: "rapier-wasm-stream" };
  }
  const wasmPath = resolve(process.cwd(), "node_modules/@dimforge/rapier3d-compat/dist/rapier_wasm3d_bg.wasm");
  let isServe = false;

  return {
    name: "rapier-wasm-stream",
    configResolved(cfg) {
      isServe = cfg.command === "serve";
    },
    configureServer(server) {
      server.middlewares.use("/assets/rapier_wasm3d_bg.wasm", (_req, res, next) => {
        try {
          const bytes = readFileSync(wasmPath);
          res.setHeader("Content-Type", "application/wasm");
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          res.end(bytes);
        } catch {
          next();
        }
      });
    },
    transform(code, id) {
      if (!id.includes("@dimforge/rapier3d-compat") || !code.includes("AGFzbQ")) return null;
      if (isServe) {
        const transformed = transformRapierSource(code, 'new URL("/assets/rapier_wasm3d_bg.wasm", self.location.href)');
        return transformed ? { code: transformed, map: null } : null;
      }
      const source = readFileSync(wasmPath);
      const refId = this.emitFile({ type: "asset", name: "rapier_wasm3d_bg.wasm", source });
      const transformed = transformRapierSource(code, `import.meta.ROLLUP_FILE_URL_${refId}`);
      return transformed ? { code: transformed, map: null } : null;
    },
  };
}
