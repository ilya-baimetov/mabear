/** Explicit development preview. The regular studio keeps its existing director and voice service. */
const dev = (import.meta as { env?: { DEV?: boolean } }).env?.DEV;
const browser = globalThis as { location?: { search: string } };
export const localScriptPreview = dev === true &&
  new URLSearchParams(browser.location?.search ?? "").get("studio") === "direct";
