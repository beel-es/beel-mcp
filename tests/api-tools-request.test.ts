import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { parse as parseYaml } from 'yaml';
import {
  buildApiTools,
  collectQuery,
  executeApiTool,
  substitutePath,
} from '../src/tools/api-tools.js';
import { ArgumentError } from '../src/tools/validate-args.js';
import type { OperationSpec } from '../src/spec/manifest.js';

function operation(over: Partial<OperationSpec>): OperationSpec {
  return {
    operationId: 'op',
    method: 'GET',
    path: '/v1/x',
    tags: ['Other'],
    summary: '',
    description: '',
    pathParams: [],
    queryParams: [],
    headerParams: [],
    successContentTypes: ['application/json'],
    binaryResponse: false,
    deprecated: false,
    hidden: false,
    scopes: [],
    securitySchemes: ['ApiKeyAuth'],
    irreversible: false,
    ...over,
  };
}

const param = (name: string): OperationSpec['pathParams'][number] => ({
  name,
  in: 'path',
  required: true,
  schema: { type: 'string' },
});

describe('path substitution', () => {
  const op = operation({
    path: '/v1/companies/{company_id}/invoices/{invoice_id}',
    pathParams: [param('company_id'), param('invoice_id')],
  });

  it('percent-encodes every value', () => {
    expect(substitutePath(op, { company_id: 'a/b', invoice_id: 'x y' })).toBe(
      '/v1/companies/a%2Fb/invoices/x%20y',
    );
  });

  it('replaces a placeholder that occurs more than once', () => {
    const repeated = operation({
      path: '/v1/a/{id}/b/{id}',
      pathParams: [param('id')],
    });
    expect(substitutePath(repeated, { id: 'z' })).toBe('/v1/a/z/b/z');
  });

  it('refuses an empty value rather than calling a different endpoint', () => {
    // `''` turns /v1/companies/{company_id}/invoices into /v1/companies//invoices,
    // which is a valid path answering about something else.
    expect(() => substitutePath(op, { company_id: '', invoice_id: 'i' })).toThrow(ArgumentError);
  });

  it('refuses a missing or non-string value', () => {
    expect(() => substitutePath(op, { invoice_id: 'i' })).toThrow(/company_id/);
    expect(() => substitutePath(op, { company_id: {}, invoice_id: 'i' })).toThrow(ArgumentError);
  });
});

describe('query parameters', () => {
  const op = operation({
    queryParams: [
      {
        name: 'status',
        in: 'query',
        required: false,
        schema: { type: 'array' },
        style: 'form',
        explode: false,
      },
      {
        name: 'kind',
        in: 'query',
        required: false,
        schema: { type: 'array' },
        style: 'form',
        explode: true,
      },
      { name: 'page', in: 'query', required: false, schema: { type: 'integer' } },
    ],
  });

  it('comma-joins an array, as style form / explode false requires', () => {
    expect(collectQuery(op, { status: ['ISSUED', 'PAID'], page: 2 })).toEqual({
      status: 'ISSUED,PAID',
      page: '2',
    });
  });

  it('repeats the parameter per item, as style form / explode true requires', () => {
    expect(collectQuery(op, { kind: ['PAYMENT', 'REFUND'] })).toEqual({
      kind: ['PAYMENT', 'REFUND'],
    });
  });

  it('reads the explode flag the contract declares on each array parameter', () => {
    const events = buildApiTools().tools.find(
      (t) => t.operation.operationId === 'listCompanyPaymentEvents',
    );
    const status = events?.operation.queryParams.find((p) => p.name === 'status');
    expect(status).toMatchObject({ style: 'form', explode: true });
  });

  it('omits absent parameters instead of sending an empty value', () => {
    expect(collectQuery(op, { status: undefined, page: null })).toEqual({});
  });

  it('only exposes operations whose array query parameters use a supported style', () => {
    const spec = parseYaml(readFileSync('openapi/public-api.yaml', 'utf8')) as {
      paths: Record<string, Record<string, { operationId?: string; parameters?: unknown[] }>>;
    };
    const exposed = new Set(buildApiTools().tools.map((t) => t.operation.operationId));
    const offenders: string[] = [];
    for (const item of Object.values(spec.paths)) {
      for (const [method, op] of Object.entries(item)) {
        if (typeof op !== 'object' || !op?.operationId || !exposed.has(op.operationId)) continue;
        for (const raw of op.parameters ?? []) {
          const p = raw as {
            in?: string;
            name?: string;
            style?: string;
            explode?: boolean;
            schema?: { type?: string };
          };
          if (p.in !== 'query' || p.schema?.type !== 'array') continue;
          if (p.style !== 'form' || typeof p.explode !== 'boolean') {
            offenders.push(`${method} ${op.operationId}.${p.name}: ${p.style}/${p.explode}`);
          }
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('the header parameters an operation declares reach the client', () => {
  it('names Idempotency-Key on the operations whose contract documents it', () => {
    const create = buildApiTools().tools.find(
      (t) => t.operation.operationId === 'createCompanyInvoice',
    );
    expect(create?.operation.headerParams.map((p) => p.name)).toContain('Idempotency-Key');
  });

  it('does not name it on an operation whose contract omits it', () => {
    const validate = buildApiTools().tools.find((t) => t.operation.operationId === 'validateNif');
    expect(validate?.operation.headerParams.map((p) => p.name) ?? []).not.toContain(
      'Idempotency-Key',
    );
  });
});

describe('an optional JSON body the caller leaves out', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('still travels as an empty JSON object, so the API does not answer 415', async () => {
    const sent: RequestInit[] = [];
    vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
      sent.push(init);
      return new Response(JSON.stringify({ success: true, data: { sent_to: [] } }), {
        headers: { 'content-type': 'application/json' },
      });
    });
    const send = buildApiTools().tools.find(
      (t) => t.operation.operationId === 'sendCompanyInvoice',
    )!;
    expect(send.operation.requestBody?.required).toBe(false);

    await executeApiTool(
      { apiKey: 'beel_sk_test_x', env: 'test', baseUrl: 'https://api.example.test' },
      send.operation,
      { company_id: 'c1', invoice_id: 'i1' },
    );
    const headers = new Headers(sent[0]!.headers);
    expect(headers.get('content-type')).toContain('application/json');
    expect(sent[0]!.body).toBe('{}');
  });
});
