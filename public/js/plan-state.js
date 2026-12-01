import { DEFAULT_STATE, MODEL_VERSION, normaliseState, validateState } from './model.js?v=2.0.1';
import { AGREEMENT_DEFAULTS, AGREEMENT_FIELDS, validateAgreements, syncAgreementsFromModel } from './agreements.js?v=2.0.1';

const FORMAT = 'missing-middle-plan';
const MAX_COMPARISONS = 6;
const MAX_FILE_LENGTH = 20 * 1024 * 1024;
const FORBIDDEN_KEYS = new Set(['__proto__', 'prototype', 'constructor']);
const has = (value, key) => Object.hasOwn(value, key);

function record(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) {
    throw new Error(`${label} must contain an object of settings.`);
  }
  if (Object.keys(value).some(key => FORBIDDEN_KEYS.has(key))) throw new Error(`${label} contains an unsupported property.`);
  return value;
}

function parseInput(raw) {
  if (typeof raw !== 'string') return record(raw, 'The plan');
  if (raw.length > MAX_FILE_LENGTH) throw new Error('Choose a plan smaller than 20 MB.');
  try { return record(JSON.parse(raw), 'The plan'); }
  catch (error) {
    if (error instanceof SyntaxError) throw new Error('The saved plan is not valid JSON.');
    throw error;
  }
}

function financialModel(raw) {
  record(raw, 'The financial plan');
  const checked = validateState(raw);
  if (!checked.valid) throw new Error(`The financial plan needs correction: ${checked.errors[0]?.message || 'invalid inputs'}`);
  return normaliseState(raw);
}

function agreementConfig(raw) {
  record(raw, 'The agreement plan');
  const allowed = {};
  for (const { key } of AGREEMENT_FIELDS) if (has(raw, key)) allowed[key] = raw[key];
  if (has(raw, 'instruments')) allowed.instruments = Array.isArray(raw.instruments) ? [...raw.instruments] : raw.instruments;
  const checked = validateAgreements(allowed);
  if (!checked.valid) throw new Error(`The agreement plan needs correction: ${checked.errors[0]}`);
  return { ...checked.config, instruments: [...checked.config.instruments] };
}

function freshAgreements(model) {
  const synced = syncAgreementsFromModel(model, AGREEMENT_DEFAULTS);
  if (!synced.valid) throw new Error(`The agreement plan could not be prepared: ${synced.errors[0] || 'check the financial inputs'}`);
  return agreementConfig(synced.config);
}

export function createFreshPlan(rawModel = DEFAULT_STATE) {
  const model = financialModel(rawModel);
  return { model, agreements: freshAgreements(model), syncAgreements: true, comparisons: [] };
}

function comparison(raw, index) {
  record(raw, `Saved comparison ${index + 1}`);
  if (!has(raw, 'model')) throw new Error(`Saved comparison ${index + 1} is missing its financial inputs.`);
  if (has(raw, 'savedAt') && typeof raw.savedAt !== 'string') throw new Error(`Saved comparison ${index + 1} needs a text date.`);
  return { model: financialModel(raw.model), savedAt: (raw.savedAt || '').slice(0, 160) };
}

function completePlan(raw, { recover = false } = {}) {
  record(raw, 'The plan');
  if (has(raw, 'format') && raw.format !== FORMAT) throw new Error('Choose a Missing Middle plan file.');
  if (has(raw, 'schemaVersion') && raw.schemaVersion !== MODEL_VERSION) throw new Error(`Use a version ${MODEL_VERSION} plan file.`);
  if (!has(raw, 'model')) throw new Error('The plan is missing its financial inputs.');
  const model = financialModel(raw.model);
  const warnings = [];
  let agreements;
  if (!has(raw, 'agreements')) {
    agreements = freshAgreements(model);
    warnings.push('Agreement inputs were rebuilt from the financial plan. Review the local parties and delivery arrangements.');
  } else {
    try { agreements = agreementConfig(raw.agreements); }
    catch (error) {
      if (!recover) throw error;
      agreements = freshAgreements(model);
      warnings.push('The saved agreement inputs could not be restored. They were rebuilt from the financial plan.');
    }
  }
  let syncAgreements = true;
  if (has(raw, 'syncAgreements')) {
    if (typeof raw.syncAgreements === 'boolean') syncAgreements = raw.syncAgreements;
    else if (!recover) throw new Error('The agreement synchronisation setting must be true or false.');
    else warnings.push('An invalid saved synchronisation setting was reset.');
  }
  const comparisons = [];
  if (has(raw, 'comparisons')) {
    if (!Array.isArray(raw.comparisons)) {
      if (!recover) throw new Error('Saved comparisons must be a list.');
      warnings.push('The saved comparison list could not be restored.');
    } else {
      if (raw.comparisons.length > MAX_COMPARISONS) {
        if (!recover) throw new Error(`Keep up to ${MAX_COMPARISONS} saved comparisons in one plan.`);
        warnings.push(`Only the first ${MAX_COMPARISONS} saved comparisons were considered for recovery.`);
      }
      raw.comparisons.slice(0, MAX_COMPARISONS).forEach((entry, index) => {
        try { comparisons.push(comparison(entry, index)); }
        catch (error) {
          if (!recover) throw new Error(`Comparison ${index + 1} could not be opened. ${error.message}`);
          warnings.push(`Saved comparison ${index + 1} could not be restored. The remaining valid comparisons were kept.`);
        }
      });
    }
  }
  return { plan: { model, agreements, syncAgreements, comparisons }, kind: 'full', warnings };
}

export function preparePlanInput(raw, { kind = 'auto' } = {}) {
  if (!['auto', 'full', 'financial'].includes(kind)) throw new Error('Choose a full plan or financial inputs.');
  const input = parseInput(raw);
  const isFull = has(input, 'model') || has(input, 'format');
  if (kind === 'full' || (kind === 'auto' && isFull)) return completePlan(input);
  if (kind === 'financial' && isFull) throw new Error('Choose financial inputs without a full-plan envelope.');
  return {
    plan: createFreshPlan(input), kind: 'financial',
    warnings: ['Financial inputs opened. Agreement inputs were rebuilt and saved comparisons cleared. Review the local parties and delivery arrangements.']
  };
}

export function restoreStoredPlan(raw) {
  if (raw === null || raw === undefined || raw === '') return { plan: createFreshPlan(), warnings: [], recovered: false };
  try {
    const input = parseInput(raw);
    const restored = has(input, 'model') || has(input, 'format') ? completePlan(input, { recover: true }) : preparePlanInput(input, { kind: 'financial' });
    return { plan: restored.plan, warnings: restored.warnings, recovered: restored.warnings.length > 0 };
  } catch (error) {
    return {
      plan: createFreshPlan(), recovered: true,
      warnings: [`The saved plan could not be restored. A fresh plan is open. ${error.message}`]
    };
  }
}

export function makePlanEnvelope(raw, { exportedAt = new Date().toISOString(), sourceEdition = '2026-12-01', releaseId } = {}) {
  const { plan } = completePlan(raw);
  if (typeof exportedAt !== 'string' || exportedAt.length > 80 || typeof sourceEdition !== 'string' || sourceEdition.length > 80) throw new Error('Use text dates for the plan export.');
  if (releaseId !== undefined && (typeof releaseId !== 'string' || releaseId.length > 160)) throw new Error('Use a text release identifier.');
  return { format: FORMAT, schemaVersion: MODEL_VERSION, exportedAt, ...plan, sourceEdition, ...(releaseId === undefined ? {} : { releaseId }) };
}
