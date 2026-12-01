import test from 'node:test';
import assert from 'node:assert/strict';
import {cloneState,calculate,cashBridge,fixedSchedule,settlementQuote,validateState,exportScenario,importScenario,makeWorkbookSpec} from '../public/js/model.js';

const close=(a,b,tol=0.001)=>assert.ok(Math.abs(a-b)<=tol,`${a} differs from ${b}`);
const clean=()=>{
  const s=cloneState();s.assets=[];s.finance=[];s.staff=[];s.services=[];
  for(const k of Object.keys(s.operations))s.operations[k]=0;
  s.operations.powerOverhead=1;s.forecast.inflationPct=0;s.forecast.rampYear1Pct=100;s.forecast.rampYear2Pct=100;s.forecast.rampYear3Pct=100;s.forecast.debtorDays=0;s.forecast.creditorDays=0;s.capital.cashFloor=0;s.capital.workingCash=0;return s;
};

test('25% total return is 4.2775% over ten annual payments',()=>{
  const r=fixedSchedule({principal:6000000,type:'fixedMarkup',markupPct:25,termYears:10});
  close(r.totalPayments,7500000);close(r.annualReturnPct,4.2774978035,1e-8);close(r.years.at(-1).balance,0);
});
test('two years of grace remain inside the agreed maturity',()=>{
  const r=fixedSchedule({principal:900000,type:'zeroInterest',termYears:12,graceYears:2});
  close(r.years[0].payment,0);close(r.years[1].payment,0);close(r.years[2].payment,90000);close(r.totalPayments,900000);
});
test('fixed-rate interest is paid during principal grace',()=>{
  const r=fixedSchedule({principal:100000,type:'fixedRate',ratePct:5,termYears:5,graceYears:1});
  close(r.years[0].payment,5000);close(r.years[0].balance,100000);close(r.annualReturnPct,5,1e-8);
});
test('early settlement credits scheduled principal and rebates future return',()=>{
  const q=settlementQuote({principal:6000000,type:'fixedMarkup',markupPct:25,termYears:10},5);
  close(q.paid,3750000);close(q.settlement,3312997.396694934);close(q.rebate,437002.603305066);
});
test('lease residual is included once in the final payment',()=>{
  const r=fixedSchedule({principal:100000,type:'lease',ratePct:5,termYears:5,residual:20000});
  close(r.years[4].payment-r.years[3].payment,20000);close(r.years[4].balance,0);close(r.annualReturnPct,5,1e-8);
});
test('free useful heat stays outside revenue and the cash account',()=>{
  const s=cloneState();s.heat.communityValueRate=.2;
  let r=calculate(s);assert.ok(r.heat.usefulKwh>0);assert.ok(r.heat.communityValue>0);close(r.heat.revenue,0);close(r.revenue.heat,0);
  s.heat.salesEnabled=true;s.heat.pricePerKwh=.03;r=calculate(s);close(r.heat.revenue,0);
  s.heat.buyerConfirmed=true;r=calculate(s);close(r.heat.revenue,r.heat.usefulKwh*.03);
});
test('funded places require the complete eligible delivery arrangement',()=>{
  const s=clean();s.training.places=20;s.training.subsidyPerPlace=2000;s.training.providerSharePct=40;s.training.completionPct=75;
  let r=calculate(s);close(r.training.potentialFunding,12000);close(r.training.activatedFunding,0);
  for(const k of ['fundingConfirmed','providerEligible','learnersEligible','courseEligible','agreementSigned'])s.training[k]=true;
  r=calculate(s);close(r.training.activatedFunding,12000);
  s.training.route='ownPlanned';r=calculate(s);close(r.training.activatedFunding,0);
  s.training.route='ownRegistered';r=calculate(s);close(r.training.activatedFunding,0);
  s.training.registrationConfirmed=true;r=calculate(s);close(r.training.activatedFunding,12000);
});
test('award premium, leave loading and qualifying earnings are separate',()=>{
  const s=clean(),p=cloneState().staff[0];Object.assign(p,{people:1,hoursPerWeek:38,weeksPerYear:52,awardRate:30,premiumPct:15,leaveWeeks:4,leaveLoadingPct:17.5,otherOncostPct:0,award:'Verified award',classification:'Verified classification',verified:true});s.staff=[p];
  const r=calculate(s);close(r.staffing.rows[0].ordinaryRate,34.5);close(r.staffing.rows[0].ordinary,68172);close(r.staffing.rows[0].leaveLoading,917.7);close(r.staffing.rows[0].superannuation,(68172+917.7)*.12);
  p.premiumPct=15.1;assert.equal(validateState(s).valid,false);
});
test('casual loading does not also add paid leave loading',()=>{
  const s=clean(),p=cloneState().staff[0];Object.assign(p,{awardRate:30,casual:true,award:'Example',classification:'Example',verified:true});s.staff=[p];const r=calculate(s);close(r.staffing.rows[0].casualLoading,1976*30*.25);close(r.staffing.rows[0].leaveLoading,0);
});
test('uncosted or unclassified staff cannot produce a complete model',()=>{
  const s=cloneState();s.capital.memberEquity=100000000;
  const r=calculate(s);assert.equal(r.summary.meetsCashFloor,true);assert.equal(r.summary.financiallyCovered,false);assert.ok(r.validation.missing.length>0);
});
test('a roster with zero paid weeks stays incomplete even when its cash is covered',()=>{
  const s=clean();s.capital.memberEquity=1000000;s.staff=[{...cloneState().staff[0],weeksPerYear:0,leaveWeeks:0}];
  const r=calculate(s);
  assert.equal(r.validation.valid,true);assert.equal(r.validation.complete,false);assert.ok(r.validation.missing.some(x=>x.field==='staff'));
  assert.equal(r.staffing.paidHours,0);assert.equal(r.staffing.total,0);assert.equal(r.staffing.complete,false);assert.equal(r.summary.meetsCashFloor,true);assert.equal(r.summary.modelComplete,false);assert.equal(r.summary.financiallyCovered,false);
  const workbook=makeWorkbookSpec(s),summary=workbook.sheets.find(x=>x.name==='Summary');
  assert.equal(summary.cells.find(x=>x.address==='C23').value,'Enter paid operating hours');
});
test('inactive roster rows can remain unpriced alongside a fully costed active role',()=>{
  const s=clean(),p=cloneState().staff[0];
  s.capital.memberEquity=10000000;s.staff=[{...p,awardRate:30,award:'Verified award',classification:'Verified classification',verified:true},{...p,id:'not-hired',people:0},{...p,id:'no-hours',hoursPerWeek:0},{...p,id:'later-year',weeksPerYear:0,leaveWeeks:0}];
  const r=calculate(s);assert.equal(r.validation.complete,true);assert.equal(r.staffing.complete,true);assert.equal(r.staffing.paidHours,1976);assert.equal(r.summary.financiallyCovered,true);
  assert.ok(r.staffing.rows.slice(1).every(x=>x.total===0&&x.complete));
  const workbook=makeWorkbookSpec(s),people=workbook.sheets.find(x=>x.name==='People'),summary=workbook.sheets.find(x=>x.name==='Summary');
  assert.deepEqual(['N7','N8','N9'].map(address=>people.cells.find(x=>x.address===address).value),['Inactive','Inactive','Inactive']);
  assert.equal(summary.cells.find(x=>x.address==='C23').value,'Costed');
});
test('customer units are linked to annual and monthly prices',()=>{
  const s=clean();s.services=[{id:'a',label:'Monthly',units:10,unitPrice:20,periods:12,confirmedUnits:4}];
  close(calculate(s).revenue.total,2400);s.forecast.useConfirmedOnly=true;close(calculate(s).revenue.total,960);
});
test('initial capital is actual entered funding less installation costs',()=>{
  const s=clean();s.assets=[{id:'a',label:'Asset',cost:1000,renewalYears:0,taxYears:0}];s.capital.workingCash=300;s.capital.memberEquity=900;
  const r=calculate(s);close(r.capital.openingCash,-100);close(r.capital.initialGap,400);
});
test('unfunded replacement cost comes from cash after available reserves',()=>{
  const s=clean();s.assets=[{id:'a',label:'Asset',cost:1000,renewalYears:2,taxYears:2}];s.capital.memberEquity=5000;s.forecast.renewalInflationPct=0;s.forecast.renewalFundingPct=50;s.forecast.years=3;
  const r=calculate(s);close(r.years[0].renewalDeposit,250);close(r.years[1].reserveDraw,500);close(r.years[1].renewalShortfall,500);close(r.years[1].reserve,0);close(r.years[1].netCash,-750);close(r.years[2].depreciation,500);
});
test('cash and reserve balances reconcile in every year',()=>{
  const r=calculate(cloneState());
  for(const y of r.years){close(y.cash,y.openingCash+y.netCash);close(y.reserve,y.reserveOpening+y.renewalDeposit-y.reserveDraw);close(y.netCash,y.operatingSurplus-y.tax-y.workingCapitalChange-y.financePayments-y.renewalDeposit-y.renewalShortfall);assert.equal(cashBridge(y).reconciled,true);}
});
test('the displayed cash bridge includes ordinary cash used for a three-year computing replacement',()=>{
  const s=clean();s.assets=[{id:'compute',label:'Computing and storage',cost:4000000,renewalYears:3,taxYears:3}];s.forecast.years=3;s.forecast.renewalInflationPct=0;s.forecast.renewalFundingPct=50;
  const y=calculate(s).years[2],bridge=cashBridge(y);
  close(y.replacementCost,4000000);close(y.reserveDraw,2000000);close(y.renewalShortfall,2000000);
  close(bridge.rows.find(x=>x.id==='renewalShortfall').amount,-2000000);close(bridge.total,-8000000/3);close(bridge.total,y.netCash);assert.equal(bridge.reconciled,true);
  assert.equal(cashBridge({...y,netCash:y.netCash+100}).reconciled,false);
  assert.throws(()=>cashBridge({...y,renewalShortfall:undefined}),/calculated annual cash-flow row/);
});
test('short forecasts report the actual selected year in website and workbook outputs',()=>{
  for(const horizon of [1,2,15]){
    const s=clean();s.forecast.years=horizon;const r=calculate(s),reportYear=Math.min(3,horizon);
    assert.equal(r.summary.forecastYears,horizon);assert.equal(r.summary.reportYear,reportYear);close(r.summary.year3NetCash,r.years[reportYear-1].netCash);
    const summary=makeWorkbookSpec(s).sheets.find(x=>x.name==='Summary'),label=summary.cells.find(x=>x.address==='B28');
    assert.equal(label.value,`Year ${reportYear} cash added or used`);assert.ok(label.formula.includes('MIN(3,'));
  }
});
test('revenue participation stops at its cap with a reduced last payment',()=>{
  const s=clean();s.services=[{id:'a',label:'Annual receipts',units:1,unitPrice:3300000,periods:1,confirmedUnits:0}];s.finance=[{...cloneState().finance[0],type:'revenueCap',principal:1000000,returnCapPct:130,revenueSharePct:5,termYears:10}];
  const r=calculate(s);close(r.years[6].revenuePayments,165000);close(r.years[7].revenuePayments,145000);close(r.years[8].revenuePayments,0);close(r.finance.totalPayments,1300000);
});
test('surplus participation respects the cash floor and does not pay from member capital alone',()=>{
  const s=clean();s.capital.memberEquity=100000;s.capital.cashFloor=50000;s.finance=[{...cloneState().finance[0],type:'surplusCap',principal:1000,revenueSharePct:30}];
  const r=calculate(s);close(r.finance.totalPayments,0);
});
test('tax exemption requires its confirmed status',()=>{
  const s=clean();s.services=[{id:'a',label:'Annual',units:1,unitPrice:10000,periods:1,confirmedUnits:0}];s.forecast.taxExempt=true;
  close(calculate(s).years[0].tax,2500);s.forecast.exemptionConfirmed=true;close(calculate(s).years[0].tax,0);
});
test('JSON round-trip retains zero, null and all selected instruments',()=>{
  const s=cloneState();s.heat.communityValueRate=.13;s.name='Dunwich local plan';const q=importScenario(exportScenario(s));assert.deepEqual(q,s);
  assert.throws(()=>importScenario('{"__proto__":{"polluted":true}}'));
  assert.throws(()=>importScenario(JSON.stringify({...s,schemaVersion:1})));
});
test('imports reject wrong supplied types and oversized rows without substituting defaults',()=>{
  for(const patch of [{nodes:30001},{nodes:1.5},{nodes:'2'},{capital:{workingCash:null}},{operations:{itKw:'120'}},{forecast:{taxExempt:'false'}},{staff:[{awardRate:'30'}]},{finance:Array.from({length:101},(_,i)=>({id:`f${i}`}))},{services:[null]}]){
    assert.equal(validateState(patch).valid,false,JSON.stringify(patch));
    assert.throws(()=>importScenario(JSON.stringify(patch)));
  }
  assert.equal(validateState({staff:[{awardRate:null}]}).valid,true);
  assert.equal(validateState({capital:{memberEquity:1000}}).valid,true);
});
test('signed customer income ends with its term and uses agreed indexation',()=>{
  const s=clean();s.forecast.useConfirmedOnly=true;s.forecast.inflationPct=10;s.services=[{...cloneState().services[0],units:10,confirmedUnits:4,unitPrice:20,contractYears:2}];
  let r=calculate(s);close(r.years[0].services,960);close(r.years[1].services,960);close(r.years[2].services,0);
  s.services[0].indexationConfirmed=true;r=calculate(s);close(r.years[1].services,1056);close(r.years[2].services,0);
});
test('provider agreements activate eligible subsidy while fee receipts require payer commitments',()=>{
  const s=clean();s.forecast.useConfirmedOnly=true;s.forecast.inflationPct=10;Object.assign(s.training,{places:20,subsidyPerPlace:2000,providerSharePct:40,studentFee:100,employerFee:200,fundingYears:2,feeContractYears:2});
  for(const k of ['fundingConfirmed','providerEligible','learnersEligible','courseEligible','agreementSigned'])s.training[k]=true;
  let r=calculate(s);close(r.training.fees,0);close(r.years[0].trainingRevenue,16000);close(r.years[1].trainingRevenue,16000);close(r.years[2].trainingRevenue,0);
  s.training.confirmedFeePlaces=5;r=calculate(s);close(r.training.fees,1500);close(r.years[1].trainingRevenue,17500);
  s.training.assumeFundingRenewal=true;r=calculate(s);close(r.years[2].trainingRevenue,0);
  s.forecast.useConfirmedOnly=false;r=calculate(s);close(r.years[2].trainingRevenue,16000+6000*1.21);
});
test('heat purchase receipts end when the buyer commitment ends',()=>{
  const s=clean();s.operations.itKw=1;s.operations.loadPct=100;Object.assign(s.heat,{capturePct:100,usePct:100,salesEnabled:true,buyerConfirmed:true,pricePerKwh:.1,contractYears:2});s.forecast.inflationPct=10;
  let r=calculate(s);close(r.years[0].heatRevenue,876);close(r.years[1].heatRevenue,876);close(r.years[2].heatRevenue,0);
  s.heat.indexationConfirmed=true;r=calculate(s);close(r.years[1].heatRevenue,963.6);
});
test('special super treatment remains incomplete until its reviewed basis is recorded',()=>{
  const s=clean(),p=cloneState().staff[0];Object.assign(p,{awardRate:30,award:'Verified award',classification:'Verified classification',verified:true,superPct:0});s.staff=[p];
  let r=calculate(s);assert.equal(r.staffing.complete,false);assert.equal(r.validation.complete,false);
  p.superExceptionReviewed=true;r=calculate(s);assert.equal(r.staffing.complete,false);
  p.superExceptionBasis='Recorded statutory treatment reviewed for this engagement';r=calculate(s);assert.equal(r.staffing.complete,true);assert.equal(r.validation.complete,true);
});
