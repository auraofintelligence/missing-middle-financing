import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { AGREEMENT_DEFAULTS, AGREEMENT_FIELDS, calculateAgreements, validateAgreements, buildAgentBrief, briefToMarkdown, INSTRUMENT_IDS } from '../public/js/agreements.js';

const row = (r,id) => r.breakdown.find(x=>x.id===id)?.count || 0;
test('defaults produce a transparent workload without invented capital agreements',()=>{
  const r=calculateAgreements();
  assert.equal(r.valid,true);
  assert.equal(row(r,'senior-loan'),0);
  assert.equal(row(r,'capital-grant'),0);
  assert.equal(row(r,'procurement'),4);
  assert.equal(row(r,'milestone'),16);
  assert.equal(r.totals.cost,0);
  assert.equal(r.totals.allItems,r.breakdown.reduce((s,x)=>s+x.count,0));
});
test('local capital scales by co-operatives and physical work by nodes',()=>{
  const r=calculateAgreements({nodeCount:10,cooperativeCount:5,lenders:2,memberInvestors:12,instruments:['member-capital','fixed-rate-loan']});
  assert.equal(row(r,'senior-loan'),10);
  assert.equal(row(r,'member-record'),60);
  assert.equal(row(r,'host'),10);
  assert.equal(row(r,'procurement'),40);
  assert.equal(row(r,'milestone'),160);
});
test('pooled finance changes instruments while retaining physical acceptance and local authority',()=>{
  const a={nodeCount:10,cooperativeCount:10,lenders:2,instruments:['fixed-rate-loan']};
  const local=calculateAgreements(a),pooled=calculateAgreements({...a,capitalScope:'pooled'});
  assert.equal(row(local,'senior-loan'),20);
  assert.equal(row(pooled,'senior-loan'),2);
  assert.equal(row(pooled,'completion'),row(local,'completion'));
  assert.equal(row(pooled,'budget-decision'),10);
});
test('selecting both senior loan rate styles never duplicates lenders',()=>{
  const r=calculateAgreements({lenders:3,instruments:['fixed-rate-loan','fixed-markup-loan']});
  assert.equal(row(r,'senior-loan'),3);
});
test('separate finance types have distinct principal agreements and security closure',()=>{
  const r=calculateAgreements({lenders:2,patientLenders:1,publicLoans:1,workingCapitalFacilities:1,instruments:['fixed-markup-loan','patient-loan','public-loan','working-capital']});
  assert.equal(row(r,'security'),5);
  assert.equal(row(r,'security-release'),5);
  assert.equal(row(r,'finance-closeout'),5);
  assert.equal(row(r,'funder-report'),5*4*5);
});
test('disabled instrument retains its count as an unresolved input rather than adding contracts',()=>{
  const r=calculateAgreements({lenders:2,instruments:[]});
  assert.equal(row(r,'senior-loan'),0);
  assert.ok(r.warnings.some(s=>s.includes('Senior lenders')));
});
test('reporting periods affect recurring work but not eventual closure count',()=>{
  const a={lenders:1,instruments:['fixed-rate-loan']};
  const short=calculateAgreements({...a,reportingYears:2}),long=calculateAgreements({...a,reportingYears:10});
  assert.equal(row(short,'funder-report'),8);
  assert.equal(row(long,'funder-report'),40);
  assert.equal(row(short,'finance-closeout'),row(long,'finance-closeout'));
});
test('pooled training contracts and annual learner records use their defined scopes',()=>{
  const r=calculateAgreements({nodeCount:3,cooperativeCount:3,serviceScope:'pooled',rtoPartners:1,trainingCohorts:4,learnersPerCohort:15,reportingYears:2});
  assert.equal(row(r,'rto-partner'),1);
  assert.equal(row(r,'cohort-schedule'),8);
  assert.equal(row(r,'learner-record'),120);
});
test('no accredited training mode keeps entered cohorts outside counted accredited records',()=>{
  const r=calculateAgreements({rtoPath:'none',trainingCohorts:5,learnersPerCohort:15});
  assert.equal(row(r,'learner-record'),0);
  assert.ok(r.warnings.some(s=>s.includes('training delivery')));
});
test('heat remains a site partnership and C-hours remain verification records',()=>{
  const r=calculateAgreements({nodeCount:2,cHourParticipantsPerNode:10,cHourChecksPerYear:12,reportingYears:3,heatReuse:true});
  assert.equal(row(r,'heat'),2);
  assert.equal(row(r,'c-hour-check'),720);
  assert.equal(Object.hasOwn(r.totals,'heatRevenue'),false);
  assert.equal(Object.hasOwn(r.totals,'cHourMoney'),false);
});
test('handling costs reconcile directly and never invent finance inputs',()=>{
  const r=calculateAgreements({adminHourlyRate:40,hoursPerAgreement:5,hoursPerCertificate:2,hoursPerDecision:1,hoursPerReport:3,hoursPerParticipantRecord:.5});
  const h=r.breakdown.reduce((s,x)=>s+x.count*x.hoursPerItem,0);
  assert.equal(r.totals.hours,h);
  assert.equal(r.totals.cost,h*40);
  assert.equal(Object.hasOwn(r,'financialModel'),false);
});
test('invalid values expose errors and unavailable totals',()=>{
  for(const input of [{nodeCount:0},{lenders:-1},{reportingYears:1.5},{adminHourlyRate:NaN},{capitalScope:'unknown'},{instruments:['made-up']},{heatReuse:'false'}]){
    const r=calculateAgreements(input);
    assert.equal(r.valid,false);
    assert.equal(r.totals,null);
    assert.ok(r.errors.length>0);
  }
});
test('valid zeros and JSON round-trips preserve the workload',()=>{
  const input={...AGREEMENT_DEFAULTS,procurementPackagesPerNode:0,completionSignoffsPerNode:0,heatReuse:false,hoursPerAgreement:0};
  const a=calculateAgreements(input),b=calculateAgreements(JSON.parse(JSON.stringify(input)));
  assert.deepEqual(a,b);
  assert.equal(row(a,'milestone'),0);
  assert.equal(row(a,'completion'),0);
});
test('work packages have a valid acyclic dependency order',()=>{
  const r=calculateAgreements({staffPerNode:2,rtoPartners:1,trainingCohorts:2,lenders:1,instruments:['fixed-rate-loan']});
  const seen=new Set();
  for(const t of r.tasks){for(const dependency of t.dependsOn)assert.ok(seen.has(dependency),`${t.id} depends on ${dependency}`);seen.add(t.id);}
});
test('agent exports retain facts, sources, assumptions and review requirements',()=>{
  const result=calculateAgreements({lenders:1,instruments:['fixed-rate-loan']});
  const brief=buildAgentBrief({},result,{scenarioName:'Island node',createdAt:'2026-12-01T00:00:00Z'});
  assert.equal(brief.scenarioName,'Island node');
  assert.equal(brief.inventory.length,result.breakdown.length);
  assert.ok(brief.tasks.every(x=>x.skills.length));
  assert.match(briefToMarkdown(brief),/LEG-04/);
  assert.match(briefToMarkdown(brief),/Island node/);
});
test('all catalogue instruments have simulation IDs and source-linked questions',async()=>{
  const catalogue=JSON.parse(await readFile(new URL('../public/data/instrument-catalogue.json',import.meta.url),'utf8'));
  assert.deepEqual(catalogue.instruments.map(x=>x.id).sort(),[...INSTRUMENT_IDS].sort());
  assert.ok(catalogue.instruments.every(x=>x.legalQuestions.length&&x.sourceIds.length&&x.countKeys.length));
  const keys=new Set(AGREEMENT_FIELDS.map(x=>x.key));
  for(const x of catalogue.instruments)for(const key of x.countKeys)assert.ok(keys.has(key),`${x.id} uses ${key}`);
});
test('all numeric controls validate their provided defaults',()=>{
  assert.equal(validateAgreements(AGREEMENT_DEFAULTS).valid,true);
  assert.equal(AGREEMENT_FIELDS.filter(f=>f.type==='number'&&f.default===undefined).length,0);
});
