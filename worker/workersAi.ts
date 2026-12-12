// Workers AI director transport (free daily allowance: 10,000 Neurons/day, resets 00:00 UTC).
// Pure helpers: the model table, the request body, response parsing and Neuron accounting. No I/O here except the
// injected AI binding call. Never logs or echoes secrets (the AI binding carries no key).
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { BeatScriptSchema, type Usage, type WorkersAiDirectorModel } from "../src/shared/schema";

/** The `env.AI` binding (wrangler.toml `[ai] binding = "AI"`); also satisfied by the REST shim in scripts/. */
export interface AiBinding {
  run(model: string, inputs: Record<string, unknown>): Promise<unknown>;
}

export interface WorkersAiModel {
  /** Workers AI catalogue id. */
  id: string;
  /** USD per million tokens (Cloudflare price list). */
  inputPerM: number;
  outputPerM: number;
  /** Model-specific request fields (thinking off: the beat script is the whole job; reasoning only burns Neurons). */
  extra: Record<string, unknown>;
}

/** Prices: https://developers.cloudflare.com/workers-ai/platform/pricing/ and the account's model catalogue
 *  (GET /accounts/{id}/ai/models/search), both read 2026-12-12. None of these needs a paid billing method. */
export const WORKERS_AI_MODELS: Record<WorkersAiDirectorModel, WorkersAiModel> = {
  "gemma-4-26b-a4b": { id: "@cf/google/gemma-4-26b-a4b-it", inputPerM: 0.1, outputPerM: 0.3, extra: { chat_template_kwargs: { enable_thinking: false } } },
  "glm-4.7-flash": { id: "@cf/zai-org/glm-4.7-flash", inputPerM: 0.0605, outputPerM: 0.4, extra: { chat_template_kwargs: { enable_thinking: false } } },
  "qwen3.8-27b": { id: "@cf/qwen/qwen3.8-27b", inputPerM: 0.45, outputPerM: 3.2, extra: { chat_template_kwargs: { enable_thinking: false } } },
};

/** 1 Neuron = $0.011 / 1,000 (Workers AI pricing page). */
export const NEURONS_PER_USD = 1000 / 0.011;
export const FREE_NEURONS_PER_DAY = 10_000;
export const WORKERS_AI_MAX_TOKENS = 3000;

export function isWorkersAiModel(model: string): model is WorkersAiDirectorModel {
  return Object.prototype.hasOwnProperty.call(WORKERS_AI_MODELS, model);
}

/** JSON schema for constrained decoding, with the enums the SDK's transform demotes to descriptions put back. */
let schemaCache: unknown = null;
export function beatScriptJsonSchema(restoreEnums: <T>(s: T) => T): unknown {
  if (!schemaCache) schemaCache = restoreEnums(zodOutputFormat(BeatScriptSchema).schema);
  return schemaCache;
}

export function buildWorkersAiBody(model: WorkersAiDirectorModel, system: string, user: string, schema: unknown): Record<string, unknown> {
  return {
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    response_format: { type: "json_schema", json_schema: { name: "BeatScript", schema, strict: true } },
    max_completion_tokens: WORKERS_AI_MAX_TOKENS,
    ...WORKERS_AI_MODELS[model].extra,
  };
}

interface ChatResult {
  choices?: { message?: { content?: string | null }; finish_reason?: string | null }[];
  response?: unknown;
  usage?: { prompt_tokens?: number; completion_tokens?: number; prompt_tokens_details?: { cached_tokens?: number } | null; neurons?: number };
}

export interface ParsedReply {
  /** The JSON value the model produced, or null when it isn't parseable JSON. */
  value: unknown;
  finish: string | null;
  usage: Usage;
  neurons: number;
  note?: string;
}

/** Strips a ```json fence or leading prose around the first top-level JSON object. */
export function extractJson(text: string): unknown {
  const t = text.trim();
  try {
    return JSON.parse(t);
  } catch {
    /* fall through */
  }
  const start = t.indexOf("{");
  const end = t.lastIndexOf("}");
  if (start >= 0 && end > start) {
    try {
      return JSON.parse(t.slice(start, end + 1));
    } catch {
      return null;
    }
  }
  return null;
}

export function estimateNeurons(model: WorkersAiDirectorModel, inputTokens: number, outputTokens: number): number {
  const p = WORKERS_AI_MODELS[model];
  return ((inputTokens * p.inputPerM + outputTokens * p.outputPerM) / 1_000_000) * NEURONS_PER_USD;
}

export function parseWorkersAiReply(model: WorkersAiDirectorModel, raw: unknown): ParsedReply {
  const r = (raw ?? {}) as ChatResult;
  const choice = r.choices?.[0];
  const content = choice?.message?.content;
  // Some models answer in the legacy shape { response: string | object }.
  const legacy = r.response;
  let value: unknown = null;
  if (typeof content === "string") value = extractJson(content);
  else if (legacy && typeof legacy === "object") value = legacy;
  else if (typeof legacy === "string") value = extractJson(legacy);
  const cached = r.usage?.prompt_tokens_details?.cached_tokens ?? 0;
  const prompt = r.usage?.prompt_tokens ?? 0;
  const usage: Usage = {
    input_tokens: Math.max(0, prompt - cached),
    output_tokens: r.usage?.completion_tokens ?? 0,
    cache_read_input_tokens: cached,
    cache_creation_input_tokens: 0,
  };
  const neurons = typeof r.usage?.neurons === "number" ? r.usage.neurons : estimateNeurons(model, prompt, usage.output_tokens);
  const out: ParsedReply = { value, finish: choice?.finish_reason ?? null, usage, neurons };
  if (value === null) out.note = `no JSON in the reply (finish_reason: ${out.finish ?? "?"})`;
  return out;
}

/** Cloudflare's "daily free allocation used up" (Workers Free plan) and rate-limit errors → offline staging. */
export function isQuotaError(e: unknown): boolean {
  const msg = e instanceof Error ? e.message : String(e);
  return /\b(4006|3036)\b|neurons|free allocation|daily.*(limit|allocation)|rate limit|capacity/i.test(msg);
}
