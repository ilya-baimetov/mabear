import { beforeEach, describe, expect, it } from "vitest";
import { resetWorkersAiQuota, runDirector, DEFAULT_MODEL } from "../../worker/direct";
import { buildWorkersAiBody, extractJson, isQuotaError, parseWorkersAiReply, WORKERS_AI_MODELS, type AiBinding } from "../../worker/workersAi";
import { buildCompactSystemPrompt } from "../../src/director/promptCompact";
import { buildSystemPrompt } from "../../src/director/prompt";
import {
  ACTOR_IDS, BeatScriptSchema, DEFAULT_DIRECTOR_MODEL, DIRECTOR_MODELS, MARK_IDS, SFX_IDS, VERBS, WORKERS_AI_DIRECTOR_MODELS,
  type BeatScript, type DirectRequest,
} from "../../src/shared/schema";
import { initialWorldState } from "../../src/compiler/worldState";
import { BUILTIN_EXAMPLES } from "../../src/director/prompt";

const REQ: DirectRequest = {
  lang: "ru",
  paragraph: "Маша прячется. Мишка её ищет.",
  previous: [],
  worldState: initialWorldState(),
  episodeId: "t",
  paragraphId: "t1",
};
const GOOD: BeatScript = BUILTIN_EXAMPLES.hide_ru.beatScript;
const reply = (content: string, usage = { prompt_tokens: 4600, completion_tokens: 450, neurons: 55 }) => ({
  choices: [{ message: { content }, finish_reason: "stop" }],
  usage: { ...usage, prompt_tokens_details: { cached_tokens: 0 } },
});

function fakeAi(...answers: (unknown | Error)[]): AiBinding & { calls: { model: string; inputs: Record<string, unknown> }[] } {
  const calls: { model: string; inputs: Record<string, unknown> }[] = [];
  return {
    calls,
    async run(model, inputs) {
      calls.push({ model, inputs });
      const a = answers[Math.min(calls.length - 1, answers.length - 1)];
      if (a instanceof Error) throw a;
      return a;
    },
  };
}

beforeEach(() => resetWorkersAiQuota());

describe("Workers AI director", () => {
  it("is the default, and the Claude models stay selectable (additive contract)", () => {
    expect(DEFAULT_MODEL).toBe(DEFAULT_DIRECTOR_MODEL);
    expect(DEFAULT_DIRECTOR_MODEL).toBe("gemma-4-26b-a4b");
    expect(DIRECTOR_MODELS).toContain("claude-opus-5-5");
    expect(DIRECTOR_MODELS).toContain("claude-haiku-5-5");
    for (const m of WORKERS_AI_DIRECTOR_MODELS) expect(WORKERS_AI_MODELS[m].id).toMatch(/^@cf\//);
  });

  it("valid reply → source llm, compact prompt, JSON-schema constrained, thinking off", async () => {
    const ai = fakeAi(reply(JSON.stringify(GOOD)));
    const res = await runDirector(REQ, { AI: ai });
    expect(res.source).toBe("llm");
    expect(res.model).toBe("gemma-4-26b-a4b");
    expect(res.usage?.input_tokens).toBe(4600);
    expect(ai.calls).toHaveLength(1);
    expect(ai.calls[0].model).toBe("@cf/google/gemma-4-26b-a4b-it");
    const inputs = ai.calls[0].inputs as { messages: { role: string; content: string }[]; response_format: { type: string }; chat_template_kwargs: unknown; temperature?: unknown };
    expect(inputs.messages[0]).toEqual({ role: "system", content: buildCompactSystemPrompt() });
    expect(inputs.messages[1].content).toContain("Маша прячется");
    expect(inputs.response_format.type).toBe("json_schema");
    expect(inputs.chat_template_kwargs).toEqual({ enable_thinking: false });
    expect(inputs.temperature).toBeUndefined();
  });

  it("request.model and DIRECTOR_MODEL pick another Workers AI model", async () => {
    const ai = fakeAi(reply(JSON.stringify(GOOD)));
    const res = await runDirector({ ...REQ, model: "qwen3.8-27b" }, { AI: ai });
    expect(ai.calls[0].model).toBe("@cf/qwen/qwen3.8-27b");
    expect(res.model).toBe("qwen3.8-27b");
    const ai2 = fakeAi(reply(JSON.stringify(GOOD)));
    await runDirector(REQ, { AI: ai2, DIRECTOR_MODEL: "glm-4.7-flash" });
    expect(ai2.calls[0].model).toBe("@cf/zai-org/glm-4.7-flash");
  });

  it("invalid JSON → one repair with the rejection appended → llm", async () => {
    const ai = fakeAi(reply("Sure! here you go"), reply("```json\n" + JSON.stringify(GOOD) + "\n```"));
    const res = await runDirector(REQ, { AI: ai });
    expect(res.source).toBe("llm");
    expect(ai.calls).toHaveLength(2);
    const second = (ai.calls[1].inputs as { messages: { content: string }[] }).messages[1].content;
    expect(second).toContain("was rejected");
    expect(res.usage?.output_tokens).toBe(900);
  });

  it("schema-invalid twice → offline staging with an error, never throws", async () => {
    const ai = fakeAi(reply(JSON.stringify({ summary: "x" })));
    const res = await runDirector(REQ, { AI: ai });
    expect(res.source).toBe("offline");
    expect(res.error).toMatch(/invalid_output/);
    expect(BeatScriptSchema.safeParse(res.beatScript).success).toBe(true);
  });

  it("daily free allocation used (4006) → offline, and later calls skip the API until 00:00 UTC", async () => {
    const quota = new Error("AiError: you have used up your daily free allocation of 10,000 neurons (4006)");
    const ai = fakeAi(quota);
    const r1 = await runDirector(REQ, { AI: ai });
    expect(r1.source).toBe("offline");
    expect(r1.error).toMatch(/workers_ai_quota/);
    const r2 = await runDirector(REQ, { AI: ai });
    expect(r2.error).toMatch(/daily_free_allocation_used/);
    expect(ai.calls).toHaveLength(1);
  });

  it("no binding → offline; timeout → offline", async () => {
    expect((await runDirector(REQ, {})).error).toMatch(/no_ai_binding/);
    const hang: AiBinding = { run: () => new Promise(() => {}) };
    const res = await runDirector(REQ, { AI: hang }, { timeoutMs: 20 });
    expect(res.source).toBe("offline");
    expect(res.error).toMatch(/timeout/);
  });

  it("Claude stays reachable as an override (no key → its own offline reason)", async () => {
    const res = await runDirector({ ...REQ, model: "claude-opus-5-5" }, { AI: fakeAi(reply(JSON.stringify(GOOD))) });
    expect(res.error).toMatch(/no_api_key/);
  });
});

describe("Workers AI helpers", () => {
  it("extracts JSON from fences and prose; parses legacy { response } replies", () => {
    expect(extractJson('```json\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(extractJson("nope")).toBeNull();
    const p = parseWorkersAiReply("gemma-4-26b-a4b", { response: { a: 1 }, usage: { prompt_tokens: 10, completion_tokens: 5 } });
    expect(p.value).toEqual({ a: 1 });
    expect(p.neurons).toBeGreaterThan(0);
  });

  it("recognises quota errors", () => {
    expect(isQuotaError(new Error("AiError: daily free allocation of 10,000 neurons (4006)"))).toBe(true);
    expect(isQuotaError(new Error("something else"))).toBe(false);
  });

  it("body never sends temperature", () => {
    const b = buildWorkersAiBody("gemma-4-26b-a4b", "s", "u", {});
    expect(b).not.toHaveProperty("temperature");
  });
});

describe("compact director prompt", () => {
  const prompt = buildCompactSystemPrompt();
  it("is ≤ 16k characters (≈4.6k tokens measured on Workers AI) — under a third of the full prompt", () => {
    expect(prompt.length).toBeLessThanOrEqual(16_000);
    expect(prompt.length * 3).toBeLessThan(buildSystemPrompt().length);
  });
  it("names every verb, mark, actor and sfx id", () => {
    for (const id of [...VERBS, ...MARK_IDS, ...ACTOR_IDS, ...SFX_IDS]) expect(prompt, id).toContain(id);
  });
  it("is deterministic and keeps the canon rules", () => {
    expect(buildCompactSystemPrompt()).toBe(prompt);
    expect(prompt).toMatch(/Never refuse/);
    expect(prompt).toMatch(/never speaks/);
  });
});
