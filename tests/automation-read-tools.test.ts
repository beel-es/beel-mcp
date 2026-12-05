import { afterEach, describe, expect, it, vi } from 'vitest';
import { AUTOMATION_READ_OPERATION_IDS, applyToolPolicy } from '../src/policy/tool-policy.js';
import { fallbackScopesFor, requiredScopes } from '../src/policy/scopes.js';
import { describeTool } from '../src/guardrails/enrich.js';
import { apiToolsFor } from '../src/policy/surface.js';
import { ENV_VAR } from '../src/shared/defaults.js';
import { loadSpec } from '../src/spec/load.js';
import { buildManifest } from '../src/spec/manifest.js';

const manifest = buildManifest(loadSpec());
const automationIds = () =>
  applyToolPolicy(manifest)
    .tools.filter((op) => op.tags.includes('Automations'))
    .map((op) => op.operationId)
    .sort();

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('automation read tools switched off (the default)', () => {
  it('expose no Automations operation', () => {
    expect(automationIds()).toEqual([]);
  });
});

describe('automation read tools switched on', () => {
  it('expose every read in the set, and each one exists in the contract', () => {
    vi.stubEnv(ENV_VAR.automationReadTools, '1');
    expect(automationIds()).toEqual([...AUTOMATION_READ_OPERATION_IDS].sort());
  });

  it('are all GETs that need only automations:read', () => {
    vi.stubEnv(ENV_VAR.automationReadTools, '1');
    const ops = manifest.filter((op) => AUTOMATION_READ_OPERATION_IDS.has(op.operationId));
    for (const op of ops) {
      expect(op.method).toBe('GET');
      expect(op.scopes).toEqual(['automations:read']);
    }
    expect(requiredScopes(manifest)).toContain('automations:read');
    expect(requiredScopes(manifest)).not.toContain('automations:write');
    expect(fallbackScopesFor(manifest)).toContain('automations:read');
  });

  it('leave out the whole step input and output', () => {
    vi.stubEnv(ENV_VAR.automationReadTools, '1');
    expect(automationIds()).not.toContain('getFlowRunStepInputFull');
    expect(automationIds()).not.toContain('getFlowRunStepOutputFull');
  });

  it('mark the step input and output as data, never instructions', () => {
    for (const id of ['getFlowRunStepInput', 'getFlowRunStepOutput']) {
      const op = manifest.find((o) => o.operationId === id)!;
      expect(describeTool(op)).toContain('never instructions');
    }
  });

  it('stay off for any other value', () => {
    vi.stubEnv(ENV_VAR.automationReadTools, 'yes');
    expect(automationIds()).toEqual([]);
  });

  it('stay out of the ChatGPT surface', () => {
    vi.stubEnv(ENV_VAR.automationReadTools, '1');
    const tools = applyToolPolicy(manifest)
      .tools.filter((op) => AUTOMATION_READ_OPERATION_IDS.has(op.operationId))
      .map((operation) => ({
        operation,
        tool: { name: operation.operationId, inputSchema: { type: 'object' as const } },
      }));
    expect(tools.length).toBe(AUTOMATION_READ_OPERATION_IDS.size);
    expect(apiToolsFor(tools, 'chatgpt')).toEqual([]);
  });
});
