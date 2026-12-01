import test from 'node:test';
import assert from 'node:assert/strict';
import { cloneState } from '../public/js/model.js';
import { createFreshPlan, preparePlanInput, restoreStoredPlan, makePlanEnvelope } from '../public/js/plan-state.js';

const copy = value => JSON.parse(JSON.stringify(value));
const comparison = (name = 'Saved local plan') => ({ model: { ...cloneState(), name }, savedAt: '1/12/2026' });

test('fresh plans derive agreements from the new model and share no mutable state', () => {
  const model = cloneState();
  model.nodes = 4;
  model.finance[0].principal = 100000;
  const before = copy(model);
  const plan = createFreshPlan(model);
  assert.equal(plan.agreements.nodeCount, 4);
  assert.equal(plan.agreements.lenders, 1);
  assert.equal(plan.agreements.staffPerNode, 3);
  assert.deepEqual(plan.comparisons, []);
  assert.deepEqual(model, before);
  plan.model.finance[0].principal = 0;
  plan.agreements.instruments.push('endowment');
  assert.deepEqual(model, before);
  assert.equal(createFreshPlan().agreements.instruments.includes('endowment'), false);
});

test('complete schema-2 plan round-trip retains customised agreements and comparisons', () => {
  const original = createFreshPlan();
  original.model.name = 'Dunwich node';
  original.agreements.anchors = 8;
  original.agreements.adminHourlyRate = 57.5;
  original.syncAgreements = false;
  original.comparisons = [comparison('Partner model')];
  const envelope = makePlanEnvelope(original, { exportedAt: '2026-12-01T00:00:00.000Z', releaseId: 'release-test' });
  const opened = preparePlanInput(JSON.stringify(envelope));
  assert.equal(opened.kind, 'full');
  assert.deepEqual(opened.plan, original);
  assert.deepEqual(opened.warnings, []);
  assert.equal(envelope.schemaVersion, 2);
  assert.equal(envelope.releaseId, 'release-test');
});

test('legacy schema-2 envelopes do not need the optional synchronisation flag', () => {
  const envelope = makePlanEnvelope(createFreshPlan());
  delete envelope.syncAgreements;
  assert.equal(preparePlanInput(envelope).plan.syncAgreements, true);
  const saved = createFreshPlan();
  assert.deepEqual(restoreStoredPlan(JSON.stringify(saved)), { plan: saved, warnings: [], recovered: false });
});

test('financial-only replacement resets agreement overrides and comparisons', () => {
  const oldPlan = createFreshPlan();
  oldPlan.agreements.sponsors = 88;
  oldPlan.agreements.grantAwards = 4;
  oldPlan.agreements.instruments.push('sponsorship', 'capital-grant');
  oldPlan.comparisons.push(comparison());
  const before = copy(oldPlan);
  const model = cloneState();
  model.nodes = 2;
  const opened = preparePlanInput(model);
  assert.equal(opened.kind, 'financial');
  assert.equal(opened.plan.agreements.nodeCount, 2);
  assert.equal(opened.plan.agreements.sponsors, 0);
  assert.equal(opened.plan.agreements.grantAwards, 0);
  assert.equal(opened.plan.agreements.instruments.includes('sponsorship'), false);
  assert.deepEqual(opened.plan.comparisons, []);
  assert.ok(opened.warnings.some(x => x.includes('rebuilt')));
  assert.deepEqual(oldPlan, before);
});

test('strict full import fails atomically if any comparison is invalid', () => {
  const envelope = makePlanEnvelope(createFreshPlan());
  envelope.comparisons = [comparison(), { model: { nodes: 'wrong' } }];
  const before = copy(envelope);
  assert.throws(() => preparePlanInput(envelope), /Comparison 2/);
  assert.deepEqual(envelope, before);
});

test('local restore retains valid inputs and comparisons while discarding damaged comparisons', () => {
  const saved = createFreshPlan();
  saved.model.capital.memberEquity = 123456;
  saved.agreements.anchors = 7;
  saved.comparisons = [comparison('Keep me'), null, { model: { nodes: 'wrong' } }, comparison('Keep me too')];
  const before = copy(saved);
  const recovered = restoreStoredPlan(JSON.stringify(saved));
  assert.equal(recovered.plan.model.capital.memberEquity, 123456);
  assert.equal(recovered.plan.agreements.anchors, 7);
  assert.deepEqual(recovered.plan.comparisons.map(x => x.model.name), ['Keep me', 'Keep me too']);
  assert.equal(recovered.recovered, true);
  assert.equal(recovered.warnings.length, 2);
  assert.deepEqual(saved, before);
});

test('invalid saved agreement settings are rebuilt without discarding valid financial inputs', () => {
  const saved = createFreshPlan();
  saved.model.nodes = 5;
  saved.agreements.nodeCount = -10;
  saved.comparisons = [comparison()];
  const restored = restoreStoredPlan(saved);
  assert.equal(restored.plan.model.nodes, 5);
  assert.equal(restored.plan.agreements.nodeCount, 5);
  assert.equal(restored.plan.comparisons.length, 1);
  assert.equal(restored.recovered, true);
  assert.throws(() => preparePlanInput(saved), /agreement plan/);
});

test('unknown and dangerous agreement properties are never retained', () => {
  const saved = createFreshPlan();
  saved.agreements.oldPrivateNotes = 'Do not carry this field';
  saved.comparisons = [{ ...comparison(), oldPrivateNotes: 'Do not carry this either' }];
  const opened = preparePlanInput(saved).plan;
  assert.equal(Object.hasOwn(opened.agreements, 'oldPrivateNotes'), false);
  assert.equal(Object.hasOwn(opened.comparisons[0], 'oldPrivateNotes'), false);
  const malicious = JSON.parse(JSON.stringify(saved).replace('"agreements":{', '"agreements":{"__proto__":{"polluted":true},'));
  assert.throws(() => preparePlanInput(malicious), /unsupported property/);
  assert.equal(Object.prototype.polluted, undefined);
});

test('full imports enforce six comparisons while local restore recovers the first six', () => {
  const saved = createFreshPlan();
  saved.comparisons = Array.from({ length: 7 }, (_, i) => comparison(String(i)));
  assert.throws(() => preparePlanInput(saved), /up to 6/);
  const restored = restoreStoredPlan(saved);
  assert.equal(restored.plan.comparisons.length, 6);
  assert.equal(restored.recovered, true);
});

test('invalid comparison dates fail strict imports but are isolated during local recovery', () => {
  const saved = createFreshPlan();
  saved.comparisons = [{ model: cloneState(), savedAt: { bad: true } }, comparison()];
  assert.throws(() => preparePlanInput(saved), /text date/);
  assert.equal(restoreStoredPlan(saved).plan.comparisons.length, 1);
});

test('missing agreement settings in old full plans are rebuilt from that model', () => {
  const model = cloneState();
  model.nodes = 3;
  const opened = preparePlanInput({ format: 'missing-middle-plan', schemaVersion: 2, model });
  assert.equal(opened.plan.agreements.nodeCount, 3);
  assert.deepEqual(opened.plan.comparisons, []);
  assert.ok(opened.warnings.length);
});

test('invalid or future stored plans fall back to a fresh plan with a recovery message', () => {
  for (const raw of ['not json', '{', 'null', JSON.stringify({ model: { nodes: -5 } }), JSON.stringify({ format: 'missing-middle-plan', schemaVersion: 999, model: cloneState() })]) {
    const restored = restoreStoredPlan(raw);
    assert.deepEqual(restored.plan, createFreshPlan());
    assert.equal(restored.recovered, true);
    assert.ok(restored.warnings[0].includes('fresh plan'));
  }
  for (const raw of [null, undefined, '']) assert.equal(restoreStoredPlan(raw).recovered, false);
});

test('strict imports reject unknown versions, formats and mismatched explicit kinds', () => {
  const plan = createFreshPlan();
  assert.throws(() => preparePlanInput({ ...plan, format: 'some-other-tool' }), /Missing Middle/);
  assert.throws(() => preparePlanInput({ ...plan, schemaVersion: 3 }), /version 2/);
  assert.throws(() => preparePlanInput(plan, { kind: 'financial' }), /without a full-plan envelope/);
  assert.throws(() => preparePlanInput(cloneState(), { kind: 'full' }), /missing its financial/);
  assert.throws(() => preparePlanInput(plan, { kind: 'unknown' }), /full plan or financial/);
});

test('sync flags and malformed comparison lists are strict on import and recoverable locally', () => {
  const saved = { ...createFreshPlan(), syncAgreements: 'false', comparisons: {} };
  assert.throws(() => preparePlanInput(saved), /must be true or false/);
  const restored = restoreStoredPlan(saved);
  assert.equal(restored.plan.syncAgreements, true);
  assert.deepEqual(restored.plan.comparisons, []);
  assert.equal(restored.warnings.length, 2);
});

test('export validation cannot silently save an invalid working model', () => {
  const saved = createFreshPlan();
  saved.model.nodes = 0;
  assert.throws(() => makePlanEnvelope(saved), /financial plan needs correction/);
});
