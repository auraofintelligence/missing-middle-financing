import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { AGREEMENT_DEFAULTS, AGREEMENT_FIELDS, calculateAgreements, validateAgreements, buildAgentBrief, briefToMarkdown, INSTRUMENT_IDS, syncAgreementsFromModel } from '../public/js/agreements.js';
import { cloneState } from '../public/js/model.js';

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
test('copying a zeroed grant and sponsorship removes their earlier counts and instruments',()=>{
  const model=cloneState();
  model.capital.publicGrant=500000;
  model.services.find(service=>service.id==='sponsorship').units=3;
  const first=syncAgreementsFromModel(model);
  assert.equal(first.valid,true);
  assert.equal(first.config.grantAwards,1);
  assert.equal(first.config.sponsors,3);
  assert.ok(first.config.instruments.includes('capital-grant'));
  assert.ok(first.config.instruments.includes('sponsorship'));
  model.capital.publicGrant=0;
  model.services.find(service=>service.id==='sponsorship').units=0;
  const cleared=syncAgreementsFromModel(model,first.config);
  assert.equal(cleared.config.grantAwards,0);
  assert.equal(cleared.config.sponsors,0);
  assert.ok(!cleared.config.instruments.includes('capital-grant'));
  assert.ok(!cleared.config.instruments.includes('sponsorship'));
  assert.equal(row(calculateAgreements(cleared.config),'capital-grant'),0);
  assert.equal(row(calculateAgreements(cleared.config),'sponsor'),0);
  assert.ok(cleared.changes.some(change=>change.field==='grantAwards'&&change.before===1&&change.after===0));
  assert.notEqual(cleared.sourceKey,first.sourceKey);
});
test('all eight finance types replace copied loan counts and clear when removed',()=>{
  const model=cloneState(),base=model.finance[0];
  model.capital.memberEquity=100000;
  model.finance=['fixedMarkup','fixedRate','zeroInterest','publicLoan','revenueCap','surplusCap','lease','ccu'].map((type,index)=>({...base,id:`finance-${index}`,type,principal:100000}));
  const first=syncAgreementsFromModel(model);
  assert.equal(first.valid,true);
  assert.equal(first.config.lenders,2);
  for(const key of ['patientLenders','publicLoans','revenueInvestors','surplusInvestors','leaseProviders','ccuInvestors'])assert.equal(first.config[key],1,key);
  assert.equal(first.config.memberInvestors,1);
  model.finance=[];
  model.capital.memberEquity=0;
  const cleared=syncAgreementsFromModel(model,first.config);
  assert.equal(cleared.valid,true);
  for(const key of ['lenders','patientLenders','publicLoans','revenueInvestors','surplusInvestors','leaseProviders','ccuInvestors','memberInvestors'])assert.equal(cleared.config[key],0,key);
  assert.deepEqual(cleared.config.instruments,[]);
});
test('a finance copy retains independent manual workload choices and instruments',()=>{
  const model=cloneState();model.nodes=2;
  const current={...AGREEMENT_DEFAULTS,cooperativeCount:5,capitalScope:'pooled',serviceScope:'pooled',grantApplications:6,workingCapitalFacilities:2,guarantors:3,anchors:4,procurementPackagesPerNode:7,reportingYears:8,adminHourlyRate:80,hoursPerAgreement:6,instruments:['guarantee','working-capital','public-private-subscription','capital-grant'],grantAwards:8,sponsors:5};
  const currentBefore=structuredClone(current),modelBefore=structuredClone(model);
  const copied=syncAgreementsFromModel(model,current);
  assert.equal(copied.valid,true);
  assert.equal(copied.config.nodeCount,2);
  assert.equal(copied.config.cooperativeCount,2);
  for(const key of ['capitalScope','serviceScope','grantApplications','workingCapitalFacilities','guarantors','anchors','procurementPackagesPerNode','reportingYears','adminHourlyRate','hoursPerAgreement'])assert.equal(copied.config[key],current[key],key);
  assert.deepEqual(copied.config.instruments,['guarantee','working-capital','public-private-subscription']);
  assert.equal(copied.config.grantAwards,0);
  assert.equal(copied.config.sponsors,0);
  assert.deepEqual(current,currentBefore);
  assert.deepEqual(model,modelBefore);
});
test('confirmed mode copies only active finance and committed sponsorship quantities',()=>{
  const model=cloneState();
  model.forecast.useConfirmedOnly=true;
  model.capital.publicGrant=500000;
  model.capital.memberEquity=100000;
  model.capital.confirmedPct=0;
  model.finance=[{...model.finance[0],principal:100000,confirmed:false},{...model.finance[0],id:'signed',type:'publicLoan',principal:200000,confirmed:true}];
  Object.assign(model.services.find(service=>service.id==='sponsorship'),{units:3,confirmedUnits:1});
  const copied=syncAgreementsFromModel(model);
  assert.equal(copied.valid,true);
  assert.equal(copied.config.lenders,0);
  assert.equal(copied.config.publicLoans,1);
  assert.equal(copied.config.memberInvestors,0);
  assert.equal(copied.config.grantAwards,0);
  assert.equal(copied.config.sponsors,1);
  assert.ok(copied.notes[0].includes('confirmed'));
});
test('training copy explains provisional grouping and clears training counts with zero places',()=>{
  const model=cloneState();
  model.training.places=24;
  model.training.subsidyPerPlace=2000;
  model.training.providerSharePct=50;
  const pending=syncAgreementsFromModel(model);
  assert.equal(pending.valid,true);
  assert.equal(pending.config.rtoPartners,1);
  assert.equal(pending.config.trainingCohorts,1);
  assert.equal(pending.config.learnersPerCohort,24);
  assert.equal(pending.config.fundedTrainingAwards,0);
  assert.ok(pending.notes.some(note=>note.includes('one annual planning cohort')));
  for(const key of ['fundingConfirmed','providerEligible','learnersEligible','courseEligible','agreementSigned'])model.training[key]=true;
  const activated=syncAgreementsFromModel(model,pending.config);
  assert.equal(activated.config.fundedTrainingAwards,1);
  model.training.places=0;
  const cleared=syncAgreementsFromModel(model,activated.config);
  for(const key of ['rtoPartners','trainingCohorts','learnersPerCohort','fundedTrainingAwards'])assert.equal(cleared.config[key],0,key);
});
test('training route and confirmed places stay connected to their financial inputs',()=>{
  const model=cloneState();
  Object.assign(model.training,{places:24,confirmedFeePlaces:6});
  model.forecast.useConfirmedOnly=true;
  const partner=syncAgreementsFromModel(model);
  assert.equal(partner.config.rtoPath,'partner');
  assert.equal(partner.config.learnersPerCohort,6);
  model.training.route='ownPlanned';
  const own=syncAgreementsFromModel(model,partner.config);
  assert.equal(own.config.rtoPath,'own-rto');
  assert.equal(own.config.rtoPartners,0);
  model.training.route='nonAccredited';
  const informal=syncAgreementsFromModel(model,own.config);
  assert.equal(informal.config.rtoPath,'none');
  assert.equal(informal.config.trainingCohorts,0);
  assert.equal(informal.config.learnersPerCohort,0);
  assert.equal(informal.config.fundedTrainingAwards,0);
});
test('sync previews are repeatable and independent manual edits do not change the source key',()=>{
  const model=cloneState();
  model.capital.publicGrant=500000;
  const first=syncAgreementsFromModel(model);
  const repeated=syncAgreementsFromModel(model,first.config);
  assert.deepEqual(repeated.changes,[]);
  assert.equal(repeated.sourceKey,first.sourceKey);
  const custom=syncAgreementsFromModel(model,{...first.config,procurementPackagesPerNode:9});
  assert.deepEqual(custom.changes,[]);
  assert.equal(custom.sourceKey,first.sourceKey);
  const overridden=syncAgreementsFromModel(model,{...first.config,grantAwards:3});
  assert.ok(overridden.changes.some(change=>change.field==='grantAwards'&&change.before===3&&change.after===1));
  model.capital.publicGrant=750000;
  const changedAmount=syncAgreementsFromModel(model,first.config);
  assert.notEqual(changedAmount.sourceKey,first.sourceKey);
});
test('invalid sync inputs return reviewable errors without a partial configuration',()=>{
  const model=cloneState();model.finance[0].principal=-1;
  const invalidModel=syncAgreementsFromModel(model);
  assert.equal(invalidModel.valid,false);
  assert.equal(invalidModel.config,null);
  assert.ok(invalidModel.errors.length);
  const invalidManual=syncAgreementsFromModel(cloneState(),{nodeCount:0});
  assert.equal(invalidManual.valid,false);
  assert.equal(invalidManual.config,null);
  const tooMany=cloneState();tooMany.training.places=100001;
  const outsideWorkload=syncAgreementsFromModel(tooMany);
  assert.equal(outsideWorkload.valid,false);
  assert.equal(outsideWorkload.config,null);
  assert.ok(outsideWorkload.errors.some(error=>error.includes('Learners per cohort')));
});
