import type { OperationSpec } from '../spec/manifest.js';

/**
 * Curated policy that decides which OpenAPI operations become MCP tools.
 *
 * Not every endpoint makes sense for an LLM agent. We *exclude by rule* the
 * operation classes that an agent cannot use or shouldn't drive:
 *
 *  - binary downloads (PDF preview, bulk ZIP, Excel/CSV export) — an agent can't
 *    consume raw bytes; the JSON variants (e.g. a PDF *URL* endpoint) stay in.
 *  - multipart uploads (Holded import, signed-PDF submission, logo) — binary
 *    file I/O that belongs to a human/UI flow, not a chat agent. The CSV imports
 *    in `TEXT_UPLOAD_OPERATION_IDS` are the exception: a CSV is text an agent
 *    can write, so the tool takes it as a string and the client builds the
 *    multipart request.
 *  - excluded tags — whole families the agent neither receives nor operates,
 *    such as webhook subscription and delivery plumbing.
 *  - session-only operations — those whose `security` does not offer
 *    `ApiKeyAuth`. This server authenticates with an API key and nothing else,
 *    so such a tool could only ever answer 401.
 *  - hidden operations — those marked `x-scalar-ignore`, left out of the public
 *    reference because they are not served yet. No override brings them back.
 *
 * Everything else is included. The rules are data-driven and testable; explicit
 * per-operation overrides exist as an escape hatch but should stay near-empty.
 */

import { API_KEY_SECURITY_SCHEME, ENV_VAR } from '../shared/defaults.js';
import { ambientEnv, readEnv, type EnvRecord } from '../shared/env.js';

/**
 * Why an operation is not a tool. A tag exclusion names the tag it matched:
 * one reason standing for every excluded family would misreport the next tag
 * added to `DEFAULT_EXCLUDED_TAGS`.
 */
export type ExclusionReason =
  | 'binary-response'
  | 'multipart-upload'
  | 'session-only'
  | 'deprecated'
  | 'hidden'
  | 'explicitly-excluded'
  | `excluded-tag:${string}`;

export interface PolicyOptions {
  /** Tags whose operations are excluded wholesale. */
  excludedTags?: Set<string>;
  /** operationIds force-excluded regardless of other rules. */
  excludedOperationIds?: Set<string>;
  /** operationIds force-included even if a rule would exclude them. */
  includedOperationIds?: Set<string>;
}

// Automations: production has no automations service yet, so those tools could only answer an error.
export const DEFAULT_EXCLUDED_TAGS = new Set(['Webhooks', 'Automations']);

/**
 * JSON operations that are callable but not agent-appropriate by default. The
 * connection query runs a query the agent writes against the customer's data
 * store, so a prompt injection could use it to read and exfiltrate that data.
 * Off unless `ENV_VAR.connectionQueryTools` is '1'.
 */
export const CONNECTION_QUERY_OPERATION_IDS = new Set(['queryCompanyConnection']);
export const DEFAULT_EXCLUDED_OPERATION_IDS = new Set(CONNECTION_QUERY_OPERATION_IDS);

/**
 * Multipart operations whose file parts are CSV, so the agent can send their
 * content as text. Any other multipart upload (images, signed PDFs, xlsx) stays
 * excluded: its bytes do not survive a round trip through a text argument.
 */
export const TEXT_UPLOAD_OPERATION_IDS = new Set([
  'previewAccountImport',
  'createAccountImport',
  'previewCompanyCustomerImport',
  'createCompanyCustomerImport',
]);

/**
 * The sheet operations of `Automations`, the one part of that tag a deployment
 * may expose before the rest exists. Off unless `ENV_VAR.sheetTools` is '1'.
 */
export const SHEET_OPERATION_IDS = new Set([
  'listSheets',
  'putSheet',
  'listSheetRows',
  'loadSheet',
  'listSheetLoads',
]);

/**
 * The reads of `Automations`: the flows of the account, their runs with the
 * steps, errors and invoices of each, the approvals and the installation. Off
 * unless `ENV_VAR.automationReadTools` is '1'. The `/full` input and output of a
 * step stay out: up to 9 MB in one result, where the preview already says what
 * it cut.
 */
export const AUTOMATION_READ_OPERATION_IDS = new Set([
  'listNodes',
  'listFlows',
  'getFlow',
  'listFlowRuns',
  'getFlowRun',
  'listFlowRunInvoices',
  'getFlowRunStepInput',
  'getFlowRunStepOutput',
  'listApprovals',
  'getApproval',
  'getInstallation',
]);

/**
 * Starting a flow run. Off unless `ENV_VAR.automationRunTool` is '1', and only in
 * mode `test`: `TEST_ONLY_OPERATION_IDS` in tools/api-tools.ts refuses any other
 * mode before the request leaves, so an agent never issues real invoices with it.
 */
export const AUTOMATION_RUN_OPERATION_IDS = new Set(['runFlow']);

/** The only place that reads `ENV_VAR.sheetTools`. */
export function sheetToolsEnabled(env: EnvRecord = ambientEnv()): boolean {
  return readEnv(env, ENV_VAR.sheetTools) === '1';
}

/** The only place that reads `ENV_VAR.automationReadTools`. */
export function automationReadToolsEnabled(env: EnvRecord = ambientEnv()): boolean {
  return readEnv(env, ENV_VAR.automationReadTools) === '1';
}

/** The only place that reads `ENV_VAR.automationRunTool`. */
export function automationRunToolEnabled(env: EnvRecord = ambientEnv()): boolean {
  return readEnv(env, ENV_VAR.automationRunTool) === '1';
}

/** The only place that reads `ENV_VAR.connectionQueryTools`. */
export function connectionQueryToolsEnabled(env: EnvRecord = ambientEnv()): boolean {
  return readEnv(env, ENV_VAR.connectionQueryTools) === '1';
}

export interface PolicyResult {
  tools: OperationSpec[];
  excluded: Array<{ op: OperationSpec; reason: ExclusionReason }>;
}

function classify(op: OperationSpec, opts: Required<PolicyOptions>): ExclusionReason | null {
  if (op.hidden) return 'hidden';
  if (opts.includedOperationIds.has(op.operationId)) return null;
  if (opts.excludedOperationIds.has(op.operationId)) return 'explicitly-excluded';
  const excludedTag = op.tags.find((tag) => opts.excludedTags.has(tag));
  if (excludedTag) return `excluded-tag:${excludedTag}`;
  if (op.deprecated) return 'deprecated';
  if (op.binaryResponse) return 'binary-response';
  if (
    op.requestBody?.contentType.includes('multipart') &&
    !TEXT_UPLOAD_OPERATION_IDS.has(op.operationId)
  )
    return 'multipart-upload';
  if (!op.securitySchemes.includes(API_KEY_SECURITY_SCHEME)) return 'session-only';
  return null;
}

export function applyToolPolicy(
  operations: OperationSpec[],
  options: PolicyOptions = {},
): PolicyResult {
  const opts: Required<PolicyOptions> = {
    excludedTags: options.excludedTags ?? DEFAULT_EXCLUDED_TAGS,
    excludedOperationIds: options.excludedOperationIds ?? DEFAULT_EXCLUDED_OPERATION_IDS,
    includedOperationIds:
      options.includedOperationIds ??
      new Set([
        ...(sheetToolsEnabled() ? SHEET_OPERATION_IDS : []),
        ...(automationReadToolsEnabled() ? AUTOMATION_READ_OPERATION_IDS : []),
        ...(automationRunToolEnabled() ? AUTOMATION_RUN_OPERATION_IDS : []),
        ...(connectionQueryToolsEnabled() ? CONNECTION_QUERY_OPERATION_IDS : []),
      ]),
  };

  const tools: OperationSpec[] = [];
  const excluded: PolicyResult['excluded'] = [];

  for (const op of operations) {
    const reason = classify(op, opts);
    if (reason) excluded.push({ op, reason });
    else tools.push(op);
  }

  return { tools, excluded };
}
