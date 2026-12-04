import { afterEach, describe, expect, it, vi } from 'vitest';
import { AUTOMATION_RUN_OPERATION_IDS, applyToolPolicy } from '../src/policy/tool-policy.js';
import { requiredScopes } from '../src/policy/scopes.js';
import { describeTool } from '../src/guardrails/enrich.js';
import { executeApiTool } from '../src/tools/api-tools.js';
import { ArgumentError } from '../src/tools/validate-args.js';
import { ENV_VAR } from '../src/shared/defaults.js';
import { loadSpec } from '../src/spec/load.js';
import { buildManifest } from '../src/spec/manifest.js';

const manifest = buildManifest(loadSpec());
const runFlow = manifest.find((op) => op.operationId === 'runFlow')!;
const toolIds = () => applyToolPolicy(manifest).tools.map((op) => op.operationId);
const config = {
  apiKey: 'beel_sk_test_x',
  env: 'test' as const,
  baseUrl: 'https://api.example.test',
};
const base = { account_id: 'a1', id: 'f1', idempotency_key: 'k1' };

function captureFetch(): RequestInit[] {
  const sent: RequestInit[] = [];
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
    sent.push(init);
    return new Response(JSON.stringify({ success: true, data: { id: 'r1' } }), {
      status: 202,
      headers: { 'content-type': 'application/json' },
    });
  });
  return sent;
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('run tool switch', () => {
  it('is off by default', () => {
    expect(toolIds()).not.toContain('runFlow');
  });

  it('exposes runFlow alone with the switch, and asks for automations:write', () => {
    vi.stubEnv(ENV_VAR.automationRunTool, '1');
    expect([...AUTOMATION_RUN_OPERATION_IDS]).toEqual(['runFlow']);
    expect(toolIds()).toContain('runFlow');
    expect(runFlow.scopes).toEqual(['automations:write']);
    expect(requiredScopes(manifest)).toContain('automations:write');
  });
});

describe('starting a run', () => {
  it('sends a run in mode test, with its idempotency key', async () => {
    const sent = captureFetch();
    const body = { mode: 'test', trigger: { date: '2026-12-01' } };
    await executeApiTool(config, runFlow, { ...base, body });
    expect(sent[0]!.body).toBe(JSON.stringify(body));
    expect(new Headers(sent[0]!.headers).get('idempotency-key')).toBe('k1');
  });

  it('refuses live, shadow and a missing mode before sending anything', async () => {
    const sent = captureFetch();
    for (const body of [{ mode: 'live' }, { mode: 'shadow' }, { trigger: {} }]) {
      await expect(executeApiTool(config, runFlow, { ...base, body })).rejects.toThrow(
        ArgumentError,
      );
    }
    expect(sent).toEqual([]);
  });

  it('keeps refusing with the pre-flight switched off', async () => {
    vi.stubEnv(ENV_VAR.disablePreflight, '1');
    const sent = captureFetch();
    await expect(
      executeApiTool(config, runFlow, { ...base, body: { mode: 'live' } }),
    ).rejects.toThrow(/must be "test"/);
    expect(sent).toEqual([]);
  });

  it('says in its description that it only runs in Test', () => {
    expect(describeTool(runFlow)).toMatch(/only sends `mode: "test"`/);
  });
});
