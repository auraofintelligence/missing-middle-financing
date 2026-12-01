export const MODEL_VERSION = 2;
export const FINANCE_TYPES = [
  {id:'fixedMarkup',label:'Fixed total return loan'},
  {id:'fixedRate',label:'Fixed annual rate loan'},
  {id:'zeroInterest',label:'Interest-free loan'},
  {id:'publicLoan',label:'Public low-interest loan'},
  {id:'revenueCap',label:'Capped share of revenue'},
  {id:'surplusCap',label:'Capped share of available cash'},
  {id:'lease',label:'Lease with agreed purchase'},
  {id:'ccu',label:'Co-operative capital unit'}
];

export const DEFAULT_STATE = {
  schemaVersion:MODEL_VERSION,name:'My local node',nodes:1,
  assets:[
    {id:'compute',label:'Computing and storage',cost:4000000,renewalYears:8,taxYears:5},
    {id:'energy',label:'Power, cooling and useful heat',cost:650000,renewalYears:15,taxYears:10},
    {id:'network',label:'Network, cyber and backup',cost:300000,renewalYears:8,taxYears:4},
    {id:'site',label:'Room, fire and access works',cost:250000,renewalYears:20,taxYears:20},
    {id:'lab',label:'Public lab and XR learning',cost:350000,renewalYears:8,taxYears:5},
    {id:'setup',label:'Spares, onboarding and start-up support',cost:250000,renewalYears:0,taxYears:0},
    {id:'contingency',label:'Integration and contingency',cost:200000,renewalYears:0,taxYears:0}
  ],
  capital:{workingCash:1200000,cashFloor:300000,memberEquity:0,privateEquity:0,publicGrant:0,donations:0,confirmedPct:0},
  finance:[{id:'senior',label:'Installation loan',type:'fixedMarkup',principal:0,ratePct:4,markupPct:25,termYears:10,graceYears:0,revenueSharePct:5,returnCapPct:125,residual:0,confirmed:false,redemptionApproved:false}],
  staff:[
    {id:'operations',label:'Operations and technical support',people:1,hoursPerWeek:38,weeksPerYear:52,awardRate:null,premiumPct:0,casual:false,casualLoadingPct:25,superPct:12,superEarningsPct:100,superExceptionReviewed:false,superExceptionBasis:'',leaveLoadingPct:17.5,leaveWeeks:4,otherOncostPct:2,penaltiesAnnual:0,award:'',classification:'',verified:false},
    {id:'training',label:'Training and learning support',people:1,hoursPerWeek:20,weeksPerYear:52,awardRate:null,premiumPct:0,casual:false,casualLoadingPct:25,superPct:12,superEarningsPct:100,superExceptionReviewed:false,superExceptionBasis:'',leaveLoadingPct:17.5,leaveWeeks:4,otherOncostPct:2,penaltiesAnnual:0,award:'',classification:'',verified:false},
    {id:'community',label:'Community and administration',people:1,hoursPerWeek:20,weeksPerYear:52,awardRate:null,premiumPct:0,casual:false,casualLoadingPct:25,superPct:12,superEarningsPct:100,superExceptionReviewed:false,superExceptionBasis:'',leaveLoadingPct:17.5,leaveWeeks:4,otherOncostPct:2,penaltiesAnnual:0,award:'',classification:'',verified:false}
  ],
  services:[
    {id:'personal',label:'Personal subscriptions',units:0,unitPrice:0,periods:12,confirmedUnits:0,contractYears:1,indexationConfirmed:false},
    {id:'business',label:'Business subscriptions',units:0,unitPrice:0,periods:12,confirmedUnits:0,contractYears:1,indexationConfirmed:false},
    {id:'publicAccess',label:'Public access and resilience contracts',units:0,unitPrice:0,periods:1,confirmedUnits:0,contractYears:1,indexationConfirmed:false},
    {id:'labs',label:'Research and community labs',units:0,unitPrice:0,periods:1,confirmedUnits:0,contractYears:1,indexationConfirmed:false},
    {id:'cyber',label:'Cyber, safety and security services',units:0,unitPrice:0,periods:1,confirmedUnits:0,contractYears:1,indexationConfirmed:false},
    {id:'automation',label:'Employment and business automation services',units:0,unitPrice:0,periods:1,confirmedUnits:0,contractYears:1,indexationConfirmed:false},
    {id:'creative',label:'Creative and design services',units:0,unitPrice:0,periods:1,confirmedUnits:0,contractYears:1,indexationConfirmed:false},
    {id:'compute',label:'Booked computing capacity',units:0,unitPrice:0,periods:1,confirmedUnits:0,contractYears:1,indexationConfirmed:false},
    {id:'sponsorship',label:'Sponsorship',units:0,unitPrice:0,periods:1,confirmedUnits:0,contractYears:1,indexationConfirmed:false}
  ],
  training:{route:'partner',places:0,subsidyPerPlace:0,providerSharePct:0,completionPct:100,costPerPlace:0,studentFee:0,employerFee:0,fundingConfirmed:false,providerEligible:false,learnersEligible:false,courseEligible:false,agreementSigned:false,registrationConfirmed:false,confirmedFeePlaces:0,feeContractYears:1,fundingYears:1,fundingIndexationConfirmed:false,feeIndexationConfirmed:false,assumeFundingRenewal:false,qualification:'',provider:''},
  operations:{itKw:120,powerOverhead:1.2,loadPct:100,energyRate:0.25,demandCharges:30000,premises:60000,connectivity:36000,maintenance:100000,insuranceLegal:60000,cyber:42000,publicProgram:40000,federation:36000,automationRecurring:0,variablePct:8,otherAnnual:0},
  heat:{capturePct:50,usePct:50,salesEnabled:false,pricePerKwh:0,buyerConfirmed:false,contractYears:1,indexationConfirmed:false,communityValueRate:0},
  participation:{people:0,hoursPerMonth:0,supervisionHoursPerYear:0,automationHoursPerWeek:0,xrSupportedPlaces:0},
  forecast:{years:15,inflationPct:2.5,rampYear1Pct:60,rampYear2Pct:80,rampYear3Pct:100,debtorDays:30,creditorDays:30,taxPct:25,taxExempt:false,exemptionConfirmed:false,grantTaxablePct:100,donationTaxablePct:100,setupTaxDeduction:0,renewalInflationPct:2.5,renewalFundingPct:100,replacementDraws:true,useConfirmedOnly:false}
};

export const FIELD_HELP = {
  'assets.cost':'The amount paid to supply and install this part of the node, in Australian dollars excluding recoverable GST.',
  'assets.renewalYears':'The number of years over which the community plans to save for renewing this part. Working equipment can keep serving the community after review.',
  'assets.taxYears':'The years used to spread this cost in the illustrative tax calculation. The accountant confirms the permitted deduction method and period.',
  'capital.workingCash':'The starting bank balance planned for wages, bills and the time between sending an invoice and being paid.',
  'capital.cashFloor':'The amount the community wants to keep available for ordinary bills and unexpected delays. Think of it as the club’s rainy-day balance.',
  'capital.memberEquity':'Money subscribed as member capital. Its rights, risk and withdrawal rules belong in the co-operative rules and offer.',
  'capital.publicGrant':'A proposed or awarded capital contribution from a public body. The agreement specifies eligible uses, payment dates and conditions.',
  'capital.confirmedPct':'The proportion of the non-loan capital contributions backed by signed commitments. Detailed evidence remains in the agreement register.',
  'staff.awardRate':'The applicable hourly ordinary base rate for this person’s award classification. Record the award, classification and effective date when verified.',
  'staff.premiumPct':'The co-operative’s addition to the ordinary award base, from the award rate to 15% above it. Penalties, loading and employer costs are calculated separately.',
  'staff.weeksPerYear':'Paid weeks in the year. Permanent staff normally have paid leave within these weeks.',
  'staff.superEarningsPct':'The share of modelled earnings used as qualifying earnings for super. Confirm the components for the actual payroll arrangement.',
  'staff.otherOncostPct':'An allowance for employer costs such as workers compensation. Replace it with the applicable quoted or calculated costs.',
  'training.providerSharePct':'The percentage of the approved training subsidy that the local node receives under its provider agreement.',
  'training.completionPct':'The proportion of the entered training subsidy expected to become payable after its funding milestones.',
  'training.costPerPlace':'Extra delivery costs for each place, such as materials and external assessment. Enter staff already costed in the roster only once.',
  'training.fundingConfirmed':'Activate funded-place receipts after the funding agreement and course, learner and provider requirements have been checked.',
  'training.confirmedFeePlaces':'Places for which the entered student and employer fee bundle has a payer commitment.',
  'training.fundingYears':'The years covered by the entered funding commitment. The confirmed forecast stops the subsidy at this point.',
  'training.feeContractYears':'The years covered by the recorded fee-payer commitments.',
  'training.assumeFundingRenewal':'Extend the funding amount after its current term in the planned view. The confirmed view uses the current commitment term.',
  'services.contractYears':'The years covered by signed customer commitments. The confirmed forecast ends the receipts at this point.',
  'services.indexationConfirmed':'Apply the forecast price increase to this signed agreement when its terms allow that increase.',
  'staff.superExceptionBasis':'The recorded payroll advice or statutory treatment supporting a lower super rate or qualifying-earnings share.',
  'heat.capturePct':'The proportion of IT electricity recovered as usable heat before the recipient’s demand is considered.',
  'heat.usePct':'The share of recovered heat that a nearby recipient can use at the right time and temperature.',
  'heat.communityValueRate':'An optional estimate of the recipient’s avoided heating cost per useful kWh. It appears in community benefits.',
  'forecast.renewalFundingPct':'The proportion of the calculated renewal saving target paid into the reserve each year.',
  'forecast.useConfirmedOnly':'Use signed capital and customer commitments in the cash forecast. The planned view also includes entered proposals.',
  'participation.automationHoursPerWeek':'Hours of tasks that automation may release for other work. The roster controls paid staffing costs.',
  'participation.hoursPerMonth':'Verified voluntary hours contributed by each participant per month. One elapsed voluntary hour is one C-hour.'
};

export function cloneState(state=DEFAULT_STATE){return JSON.parse(JSON.stringify(state));}

const numeric = (v,d=0) => typeof v==='number'&&Number.isFinite(v)?v:d;
const positive = (v,d=0) => Math.max(0,numeric(v,d));
const percentage = v => Math.min(100,positive(v));
const text = (v,d='') => typeof v==='string'?v.slice(0,500):d;
const bool = v => v===true;
const sum = xs => xs.reduce((a,b)=>a+b,0);
const paidHoursForRole = p => positive(p.people)*positive(p.hoursPerWeek)*Math.min(52,positive(p.weeksPerYear));
const safe = object => {
  if(!object||typeof object!=='object')return;
  for(const key of Object.keys(object)){
    if(['__proto__','prototype','constructor'].includes(key))throw new Error('The file contains an unsupported property.');
    safe(object[key]);
  }
};
const objectFields=(defaults,value={})=>{if(!value||typeof value!=='object')value={};return Object.fromEntries(Object.entries(defaults).map(([k,d])=>[k,typeof d==='number'?numeric(value[k],d):typeof d==='boolean'?bool(value[k]??d):text(value[k],d)]));};

export function normaliseState(raw={}){
  safe(raw);
  const d=cloneState(),s={schemaVersion:MODEL_VERSION,name:text(raw.name,d.name),nodes:Math.max(1,Math.min(30000,Math.round(numeric(raw.nodes,d.nodes))))};
  for(const key of ['capital','operations','heat','participation','forecast','training'])s[key]=objectFields(d[key],raw[key]);
  for(const key of ['assets','finance','staff','services']){
    const source=Array.isArray(raw[key])?raw[key]:d[key],prototype=d[key][0];
    s[key]=source.slice(0,100).map((row,i)=>{
      const entry=objectFields(prototype,row);
      entry.id=text(row.id,`${key}-${i+1}`);entry.label=text(row.label,entry.id);
      if(key==='staff')entry.awardRate=row.awardRate===null||row.awardRate===''||row.awardRate===undefined?null:numeric(row.awardRate,null);
      return entry;
    });
  }
  return s;
}

export function validateState(raw={}){
  const errors=[],missing=[],warnings=[];
  const add=(list,field,message)=>list.push({field,message});
  const supplied=(value,template,path='')=>{
    if(Array.isArray(template)){
      if(!Array.isArray(value)){add(errors,path,'Use an array of calculator rows.');return;}
      if(value.length>100){add(errors,path,'Use up to 100 rows in one local plan.');return;}
      value.forEach((row,i)=>supplied(row,template[0],`${path}.${i}`));return;
    }
    if(template!==null&&typeof template==='object'){
      if(value===null||typeof value!=='object'||Array.isArray(value)){add(errors,path||'file','Use an object of calculator settings.');return;}
      for(const [key,prototype]of Object.entries(template))if(Object.hasOwn(value,key))supplied(value[key],prototype,path?`${path}.${key}`:key);
      return;
    }
    if(template===null){if(value!==null&&(typeof value!=='number'||!Number.isFinite(value)))add(errors,path,'Enter a finite hourly rate, or leave the rate null until verified.');return;}
    if(typeof template==='number'){if(typeof value!=='number'||!Number.isFinite(value))add(errors,path,'Enter a finite number.');return;}
    if(typeof value!==typeof template)add(errors,path,typeof template==='boolean'?'Use true or false for this setting.':'Use text for this setting.');
  };
  let s;
  try{safe(raw);supplied(raw,DEFAULT_STATE);if(errors.length)return {valid:false,complete:false,errors,missing,warnings};s=normaliseState(raw);}catch(e){return {valid:false,complete:false,errors:[{field:'file',message:e.message}],missing,warnings};}
  if(raw.schemaVersion!==undefined&&raw.schemaVersion!==MODEL_VERSION)add(errors,'schemaVersion',`Use a version ${MODEL_VERSION} scenario file.`);
  const range=(v,min,max,field)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)add(errors,field,`Enter a number from ${min} to ${max}.`);};
  const visit=(v,path='')=>{if(!v||typeof v!=='object')return;for(const [k,x]of Object.entries(v)){const p=path?`${path}.${k}`:k;if(typeof x==='number'&&!Number.isFinite(x))add(errors,p,'Enter a finite number.');else if(x&&typeof x==='object')visit(x,p);}};
  visit(raw);
  range(raw.nodes??s.nodes,1,30000,'nodes');
  if(raw.nodes!==undefined&&!Number.isInteger(raw.nodes))add(errors,'nodes','Use a whole number of similar nodes.');
  for(const [key,value] of Object.entries(s.capital))range(value,0,key==='confirmedPct'?100:1e12,`capital.${key}`);
  for(const [key,value] of Object.entries(s.operations))range(value,0,key==='powerOverhead'?10:key==='loadPct'||key==='variablePct'?100:1e10,`operations.${key}`);
  if(s.operations.powerOverhead<1)add(errors,'operations.powerOverhead','The facility electricity multiplier starts at 1.');
  for(const [i,a] of s.assets.entries()){
    range(a.cost,0,1e12,`assets.${i}.cost`);range(a.renewalYears,0,60,`assets.${i}.renewalYears`);range(a.taxYears,0,60,`assets.${i}.taxYears`);
    if(!Number.isInteger(a.renewalYears)||!Number.isInteger(a.taxYears))add(errors,`assets.${i}`,'Use whole years for renewal and tax deduction periods.');
  }
  for(const [i,f]of s.finance.entries()){
    if(!FINANCE_TYPES.some(x=>x.id===f.type))add(errors,`finance.${i}.type`,'Choose one of the listed financing instruments.');
    range(f.principal,0,1e12,`finance.${i}.principal`);range(f.termYears,1,40,`finance.${i}.termYears`);range(f.graceYears,0,Math.max(0,f.termYears-1),`finance.${i}.graceYears`);
    for(const k of ['ratePct','markupPct','revenueSharePct'])range(f[k],0,k==='markupPct'?500:100,`finance.${i}.${k}`);
    range(f.returnCapPct,100,1000,`finance.${i}.returnCapPct`);
    range(f.residual,0,f.principal,`finance.${i}.residual`);
    if(!Number.isInteger(f.termYears)||!Number.isInteger(f.graceYears))add(errors,`finance.${i}`,'Use whole years for the repayment term and grace period.');
    if(f.principal>0&&!f.confirmed)add(warnings,`finance.${i}.confirmed`,`${f.label} is a proposed financing commitment.`);
    if(f.type==='ccu'&&f.principal>0&&!f.redemptionApproved)add(missing,`finance.${i}.redemptionApproved`,`${f.label} needs an approved and legally supported redemption arrangement.`);
  }
  for(const [i,p]of s.staff.entries()){
    range(p.people,0,10000,`staff.${i}.people`);range(p.hoursPerWeek,0,168,`staff.${i}.hoursPerWeek`);range(p.weeksPerYear,0,52,`staff.${i}.weeksPerYear`);range(p.premiumPct,0,15,`staff.${i}.premiumPct`);
    for(const k of ['casualLoadingPct','superPct','superEarningsPct','leaveLoadingPct','otherOncostPct'])range(p[k],0,100,`staff.${i}.${k}`);
    range(p.leaveWeeks,0,Math.min(52,p.weeksPerYear),`staff.${i}.leaveWeeks`);range(p.penaltiesAnnual,0,1e8,`staff.${i}.penaltiesAnnual`);
    if(p.awardRate!==null)range(p.awardRate,0,10000,`staff.${i}.awardRate`);
    if(paidHoursForRole(p)>0){
      if(!(p.awardRate>0))add(missing,`staff.${i}.awardRate`,`${p.label}: enter the applicable hourly award rate.`);
      if(!p.award||!p.classification||!p.verified)add(missing,`staff.${i}.classification`,`${p.label}: verify award coverage and classification.`);
      if((p.superPct<12||p.superEarningsPct<100)&&!(p.superExceptionReviewed&&p.superExceptionBasis))add(missing,`staff.${i}.superExceptionBasis`,`${p.label}: record the reviewed basis for the superannuation rate or qualifying-earnings allocation.`);
    }
  }
  for(const [i,r]of s.services.entries()){
    for(const k of ['units','unitPrice','confirmedUnits'])range(r[k],0,1e9,`services.${i}.${k}`);
    if(![1,12].includes(r.periods))add(errors,`services.${i}.periods`,'Use 1 for an annual price or 12 for a monthly price.');
    if(r.confirmedUnits>r.units)add(errors,`services.${i}.confirmedUnits`,'Signed units can be up to the total planned units.');
    range(r.contractYears,1,40,`services.${i}.contractYears`);
    if(!Number.isInteger(r.contractYears))add(errors,`services.${i}.contractYears`,'Use whole agreement years in the annual forecast.');
  }
  range(s.forecast.years,1,40,'forecast.years');
  if(!Number.isInteger(s.forecast.years))add(errors,'forecast.years','Use a whole number of forecast years.');
  for(const k of ['rampYear1Pct','rampYear2Pct','rampYear3Pct','taxPct','grantTaxablePct','donationTaxablePct','renewalFundingPct'])range(s.forecast[k],0,100,`forecast.${k}`);
  for(const k of ['inflationPct','renewalInflationPct'])range(s.forecast[k],0,30,`forecast.${k}`);
  for(const k of ['debtorDays','creditorDays'])range(s.forecast[k],0,365,`forecast.${k}`);
  for(const k of ['capturePct','usePct'])range(s.heat[k],0,100,`heat.${k}`);
  for(const k of ['pricePerKwh','communityValueRate'])range(s.heat[k],0,1e6,`heat.${k}`);
  for(const [k,v]of Object.entries(s.participation))range(v,0,1e9,`participation.${k}`);
  range(s.forecast.setupTaxDeduction,0,1e12,'forecast.setupTaxDeduction');
  range(s.heat.contractYears,1,40,'heat.contractYears');
  if(!Number.isInteger(s.heat.contractYears))add(errors,'heat.contractYears','Use whole agreement years in the annual forecast.');
  if(s.heat.salesEnabled&&!s.heat.buyerConfirmed)add(warnings,'heat.buyerConfirmed','Confirm the heat purchase agreement to activate cash receipts.');
  if(s.forecast.taxExempt&&!s.forecast.exemptionConfirmed)add(warnings,'forecast.exemptionConfirmed','Confirm the entity’s tax exemption to activate the exempt calculation.');
  const t=s.training;
  for(const k of ['places','subsidyPerPlace','costPerPlace','studentFee','employerFee'])range(t[k],0,1e9,`training.${k}`);
  for(const k of ['providerSharePct','completionPct'])range(t[k],0,100,`training.${k}`);
  range(t.confirmedFeePlaces,0,t.places,'training.confirmedFeePlaces');
  range(t.fundingYears,1,40,'training.fundingYears');range(t.feeContractYears,1,40,'training.feeContractYears');
  for(const k of ['fundingYears','feeContractYears'])if(!Number.isInteger(t[k]))add(errors,`training.${k}`,'Use whole agreement years in the annual forecast.');
  if(!['partner','ownPlanned','ownRegistered','nonAccredited'].includes(t.route))add(errors,'training.route','Choose partner delivery, planned own RTO, registered own RTO or non-accredited learning.');
  if(t.places*t.subsidyPerPlace>0&&!trainingReady(t))add(warnings,'training.fundingConfirmed','Funded training receipts activate after the funding, provider, learner, course and delivery agreements are confirmed.');
  if(!s.staff.some(p=>paidHoursForRole(p)>0))add(missing,'staff','Enter paid operating hours, including paid weeks, for at least one role that operates and supervises the node.');
  for(const key of ['assets','finance','staff','services']){
    const ids=s[key].map(x=>x.id);if(new Set(ids).size!==ids.length)add(errors,key,'Use a distinct identifier for each row.');
  }
  return {valid:errors.length===0,complete:errors.length===0&&missing.length===0,errors,missing,warnings};
}

function trainingReady(t){return (t.route==='partner'||(t.route==='ownRegistered'&&t.registrationConfirmed))&&t.fundingConfirmed&&t.providerEligible&&t.learnersEligible&&t.courseEligible&&t.agreementSigned;}

export function annualReturn(cashFlows){
  if(!cashFlows.some(v=>v<0)||!cashFlows.some(v=>v>0))return null;
  const npv=r=>cashFlows.reduce((v,c,i)=>v+c/(1+r)**i,0);
  let lo=-0.9999,hi=1;
  while(npv(hi)>0&&hi<1024)hi*=2;
  if(npv(lo)*npv(hi)>0)return null;
  for(let i=0;i<180;i++){const mid=(lo+hi)/2;if(npv(mid)>0)lo=mid;else hi=mid;}
  return (lo+hi)/2;
}

export function fixedSchedule(input){
  const f={...DEFAULT_STATE.finance[0],...input};
  const principal=positive(f.principal),term=Math.max(1,Math.min(40,Math.round(positive(f.termYears,10)))),grace=Math.min(term-1,Math.round(positive(f.graceYears)));
  const annualRate=f.type==='zeroInterest'?0:positive(f.ratePct)/100;
  const amortYears=term-grace;
  const markupPayment=principal*(1+positive(f.markupPct)/100)/amortYears;
  const residual=f.type==='lease'?Math.min(principal,positive(f.residual)):0;
  const ratePayment=annualRate===0?(principal-residual)/amortYears:(principal-residual/(1+annualRate)**amortYears)*annualRate/(1-(1+annualRate)**(-amortYears));
  const payments=Array.from({length:term},(_,i)=>(f.type==='fixedMarkup'?(i<grace?0:markupPayment):(i<grace?principal*annualRate:ratePayment))+(i===term-1?residual:0));
  const irr=principal===0?0:annualReturn([-principal,...payments])??0;
  let balance=principal;
  const years=payments.map((payment,i)=>{
    const opening=balance,financeCharge=opening*irr;balance=Math.max(0,opening+financeCharge-payment);
    if(i===term-1&&balance<0.01)balance=0;
    return {year:i+1,opening,financeCharge,payment,principalRepaid:payment-financeCharge,balance};
  });
  return {principal,annualReturnPct:irr*100,totalPayments:sum(payments),totalReturn:sum(payments)-principal,years};
}

export function settlementQuote(input,completedPayments=0){
  const schedule=fixedSchedule(input),n=Math.max(0,Math.min(schedule.years.length,Math.round(completedPayments)));
  const paid=sum(schedule.years.slice(0,n).map(y=>y.payment)),remainingScheduled=sum(schedule.years.slice(n).map(y=>y.payment)),settlement=n===0?schedule.principal:schedule.years[n-1].balance;
  return {completedPayments:n,paid,settlement,remainingScheduled,rebate:Math.max(0,remainingScheduled-settlement),totalReceipts:paid+settlement};
}

function staffCosts(p){
  const paidHours=paidHoursForRole(p);
  const rate=p.awardRate===null?null:positive(p.awardRate)*(1+Math.min(15,positive(p.premiumPct))/100);
  const ordinary=paidHours*(rate??0);
  const loading=p.casual?ordinary*percentage(p.casualLoadingPct)/100:0;
  const leave=p.casual?0:positive(p.people)*positive(p.hoursPerWeek)*Math.min(positive(p.leaveWeeks),positive(p.weeksPerYear))*(rate??0)*percentage(p.leaveLoadingPct)/100;
  const penalties=positive(p.people)*positive(p.penaltiesAnnual);
  const gross=ordinary+loading+leave+penalties;
  const superannuation=gross*percentage(p.superEarningsPct)/100*percentage(p.superPct)/100;
  const other=gross*percentage(p.otherOncostPct)/100;
  return {...p,paidHours,ordinaryRate:rate,ordinary,casualLoading:loading,leaveLoading:leave,penalties,gross,superannuation,otherOncosts:other,total:gross+superannuation+other,complete:paidHours===0||(rate>0&&p.verified&&!!p.award&&!!p.classification&&((p.superPct>=12&&p.superEarningsPct>=100)||(p.superExceptionReviewed&&!!p.superExceptionBasis)))};
}

export function cashBridge(yearRow){
  const components=[
    ['revenue','Operating income',1],
    ['operatingCosts','Running costs and paid work',-1],
    ['tax','Income tax',-1],
    ['workingCapitalChange','Change in cash tied up in invoice timing',-1],
    ['financePayments','Finance payments',-1],
    ['renewalDeposit','Money saved for renewal',-1],
    ['renewalShortfall','Replacement cost paid from ordinary cash',-1]
  ];
  if(!yearRow||!Number.isInteger(yearRow.year)||yearRow.year<1||!Number.isFinite(yearRow.netCash)||components.some(([id])=>!Number.isFinite(yearRow[id])))throw new TypeError('Use a calculated annual cash-flow row.');
  const rows=components.map(([id,label,sign])=>({id,label,amount:yearRow[id]*sign}));
  const total=sum(rows.map(r=>r.amount)),difference=total-yearRow.netCash;
  return {year:yearRow.year,rows,total,netCash:yearRow.netCash,difference,reconciled:Math.abs(difference)<0.005};
}

export function calculate(raw=DEFAULT_STATE){
  const state=normaliseState(raw),validation=validateState(raw),s=state;
  const horizon=Math.max(1,Math.min(40,Math.round(s.forecast.years))),confirmed=s.forecast.useConfirmedOnly;
  const installation=sum(s.assets.map(a=>positive(a.cost)));
  const nonDebt=positive(s.capital.memberEquity)+positive(s.capital.privateEquity)+positive(s.capital.publicGrant)+positive(s.capital.donations);
  const confirmedNonDebt=nonDebt*percentage(s.capital.confirmedPct)/100;
  const financeProceeds=sum(s.finance.map(f=>(!confirmed||f.confirmed)?positive(f.principal):0));
  const plannedFunds=nonDebt+sum(s.finance.map(f=>positive(f.principal)));
  const confirmedFunds=confirmedNonDebt+sum(s.finance.filter(f=>f.confirmed).map(f=>positive(f.principal)));
  const funds=(confirmed?confirmedNonDebt:nonDebt)+financeProceeds;
  const capital={installation,workingCash:positive(s.capital.workingCash),required:installation+positive(s.capital.workingCash),plannedFunds,confirmedFunds,activeFunds:funds,commitmentGap:Math.max(0,plannedFunds-confirmedFunds),initialGap:Math.max(0,installation+positive(s.capital.workingCash)-funds),openingCash:funds-installation};
  const staff=s.staff.map(staffCosts);
  const staffing={rows:staff,paidHours:sum(staff.map(p=>p.paidHours)),fte:sum(staff.map(p=>p.paidHours))/1976,ordinary:sum(staff.map(p=>p.ordinary)),gross:sum(staff.map(p=>p.gross)),superannuation:sum(staff.map(p=>p.superannuation)),otherOncosts:sum(staff.map(p=>p.otherOncosts)),total:sum(staff.map(p=>p.total)),complete:staff.every(p=>p.complete)&&staff.some(p=>p.paidHours>0)};
  const serviceRows=s.services.map(r=>({...r,planned:positive(r.units)*positive(r.unitPrice)*(r.periods===12?12:1),confirmed:Math.min(positive(r.confirmedUnits),positive(r.units))*positive(r.unitPrice)*(r.periods===12?12:1)}));
  const t=s.training,eligible=trainingReady(t),potentialFunding=positive(t.places)*positive(t.subsidyPerPlace)*percentage(t.providerSharePct)/100*percentage(t.completionPct)/100;
  const plannedFees=positive(t.places)*(positive(t.studentFee)+positive(t.employerFee));
  const training={...t,eligible,potentialFunding,activatedFunding:eligible?potentialFunding:0,plannedFees,fees:confirmed?Math.min(t.places,positive(t.confirmedFeePlaces))*(positive(t.studentFee)+positive(t.employerFee)):plannedFees,deliveryCost:positive(t.places)*positive(t.costPerPlace)};
  training.revenue=training.activatedFunding+training.fees;training.netContribution=training.revenue-training.deliveryCost;
  const itKwh=positive(s.operations.itKw)*percentage(s.operations.loadPct)/100*8760;
  const facilityKwh=itKwh*Math.max(1,positive(s.operations.powerOverhead,1));
  const usefulKwh=itKwh*percentage(s.heat.capturePct)/100*percentage(s.heat.usePct)/100;
  const heat={itKwh,facilityKwh,recoveredKwh:itKwh*percentage(s.heat.capturePct)/100,usefulKwh,communityValue:usefulKwh*positive(s.heat.communityValueRate),revenue:s.heat.salesEnabled&&s.heat.buyerConfirmed?usefulKwh*positive(s.heat.pricePerKwh):0};
  const serviceRevenue=sum(serviceRows.map(r=>confirmed?r.confirmed:r.planned));
  const revenue={rows:serviceRows,plannedServices:sum(serviceRows.map(r=>r.planned)),confirmedServices:sum(serviceRows.map(r=>r.confirmed)),activeServices:serviceRevenue,training:training.revenue,heat:heat.revenue,total:serviceRevenue+training.revenue+heat.revenue};
  const participation={cHours:positive(s.participation.people)*positive(s.participation.hoursPerMonth)*12,supervisionHours:positive(s.participation.supervisionHoursPerYear),automationHours:positive(s.participation.automationHoursPerWeek)*52,xrSupportedPlaces:positive(s.participation.xrSupportedPlaces)};
  const energyCost=facilityKwh*positive(s.operations.energyRate);
  const fixedKeys=['demandCharges','premises','connectivity','maintenance','insuranceLegal','cyber','publicProgram','federation','automationRecurring','otherAnnual'];
  const fixedOther=energyCost+sum(fixedKeys.map(k=>positive(s.operations[k])));
  const operations={energyCost,fixedOther,fixedTotal:fixedOther+staffing.total,variableAtFullVolume:revenue.total*percentage(s.operations.variablePct)/100,trainingCost:training.deliveryCost};
  operations.totalAtFullVolume=operations.fixedTotal+operations.variableAtFullVolume+training.deliveryCost;
  const renewalRows=s.assets.map(a=>({...a,annualTarget:a.renewalYears>0?positive(a.cost)*(1+positive(s.forecast.renewalInflationPct)/100)**a.renewalYears/a.renewalYears:0}));
  const renewal={rows:renewalRows,firstAnnualTarget:sum(renewalRows.map(a=>a.annualTarget)),firstAnnualDeposit:sum(renewalRows.map(a=>a.annualTarget))*percentage(s.forecast.renewalFundingPct)/100};
  const activeFinance=s.finance.map(f=>({...f,principal:(!confirmed||f.confirmed)?positive(f.principal):0}));
  const financeRows=activeFinance.map(f=>({...f,schedule:['fixedMarkup','fixedRate','zeroInterest','publicLoan','lease'].includes(f.type)?fixedSchedule(f):null,remainingCap:positive(f.principal)*positive(f.returnCapPct)/100,principalOutstanding:positive(f.principal),payments:[],charges:[]}));
  const assets=s.assets.map(a=>({...a,cohorts:[{cost:positive(a.cost),start:0,disposal:Infinity}]}));
  let cash=capital.openingCash,reserve=0,workingCapital=0,taxLoss=0;
  const years=[];
  const taxRate=s.forecast.taxExempt&&s.forecast.exemptionConfirmed?0:percentage(s.forecast.taxPct)/100;
  const grantReceived=positive(s.capital.publicGrant)*(confirmed?percentage(s.capital.confirmedPct)/100:1);
  for(let year=1;year<=horizon;year++){
    const inflation=(1+positive(s.forecast.inflationPct)/100)**(year-1);
    const ramp=percentage(year===1?s.forecast.rampYear1Pct:year===2?s.forecast.rampYear2Pct:s.forecast.rampYear3Pct)/100;
    const services=(confirmed?sum(serviceRows.map(r=>year<=r.contractYears?r.confirmed*(r.indexationConfirmed?inflation:1):0)):serviceRevenue*inflation)*ramp;
    const funded=year<=t.fundingYears||(!confirmed&&t.assumeFundingRenewal)?training.activatedFunding*(t.fundingIndexationConfirmed?inflation:1):0;
    const fees=(confirmed?year<=t.feeContractYears?training.fees*(t.feeIndexationConfirmed?inflation:1):0:training.fees*inflation);
    const trainingRevenue=(funded+fees)*ramp,heatRevenue=year<=s.heat.contractYears?heat.revenue*(s.heat.indexationConfirmed?inflation:1):0;
    const income=services+trainingRevenue+heatRevenue;
    const payroll=staffing.total*inflation,nonPayroll=fixedOther*inflation,variable=income*percentage(s.operations.variablePct)/100,trainingCost=training.deliveryCost*ramp*inflation;
    const operatingCosts=payroll+nonPayroll+variable+trainingCost,operatingSurplus=income-operatingCosts;
    let financeCharge=0,fixedPayments=0,revenuePayments=0,ccuPayments=0;
    for(const f of financeRows){
      const row=f.schedule?.years[year-1];
      if(row){fixedPayments+=row.payment;financeCharge+=row.financeCharge;f.principalOutstanding=row.balance;f.payments.push(row.payment);f.charges.push(row.financeCharge);}
      else if(f.schedule){f.payments.push(0);f.charges.push(0);}
      else if(f.type==='revenueCap'){
        const p=year>f.graceYears&&year<=f.termYears?Math.min(f.remainingCap,income*percentage(f.revenueSharePct)/100):0;
        f.remainingCap-=p;f.principalOutstanding=Math.max(0,f.principal-sum(f.payments)-p);revenuePayments+=p;f.payments.push(p);f.charges.push(0);
      }else if(f.type==='ccu'){
        const p=year<=f.termYears?f.principal*percentage(f.ratePct)/100+(year===f.termYears&&f.redemptionApproved?f.principal:0):0;
        if(year===f.termYears&&f.redemptionApproved)f.principalOutstanding=0;ccuPayments+=p;f.payments.push(p);f.charges.push(0);
      }
    }
    let depreciation=0,renewalTarget=0,replacementCost=0;
    for(const a of assets){
      if(a.taxYears>0)depreciation+=sum(a.cohorts.filter(c=>year>c.start&&year<=c.start+a.taxYears&&year<=c.disposal).map(c=>c.cost/a.taxYears));
      if(a.renewalYears>0){
        const cycleEnd=Math.ceil(year/a.renewalYears)*a.renewalYears;
        renewalTarget+=a.cost*(1+positive(s.forecast.renewalInflationPct)/100)**cycleEnd/a.renewalYears;
        if(s.forecast.replacementDraws&&year%a.renewalYears===0){
          const replacement=a.cost*(1+positive(s.forecast.renewalInflationPct)/100)**year;
          replacementCost+=replacement;
          for(const c of a.cohorts)if(c.disposal===Infinity)c.disposal=year;
          a.cohorts.push({cost:replacement,start:year,disposal:Infinity});
        }
      }
    }
    const renewalDeposit=renewalTarget*percentage(s.forecast.renewalFundingPct)/100;
    const reserveOpening=reserve,reserveAvailable=reserve+renewalDeposit,reserveDraw=Math.min(reserveAvailable,replacementCost),renewalShortfall=Math.max(0,replacementCost-reserveAvailable);
    reserve=reserveAvailable-reserveDraw;
    const assessableGrant=year===1?grantReceived*percentage(s.forecast.grantTaxablePct)/100+positive(s.capital.donations)*(confirmed?percentage(s.capital.confirmedPct)/100:1)*percentage(s.forecast.donationTaxablePct)/100:0;
    const taxableBeforeLoss=operatingSurplus-financeCharge-depreciation+assessableGrant-(year===1?positive(s.forecast.setupTaxDeduction):0);
    const lossOpening=taxLoss,lossUsed=Math.min(taxLoss,Math.max(0,taxableBeforeLoss));
    const taxable=Math.max(0,taxableBeforeLoss-lossUsed);taxLoss=taxLoss-lossUsed+Math.max(0,-taxableBeforeLoss);
    const tax=taxable*taxRate;
    const nextWorkingCapital=income*positive(s.forecast.debtorDays)/365-(nonPayroll+variable+trainingCost)*positive(s.forecast.creditorDays)/365;
    const workingCapitalChange=nextWorkingCapital-workingCapital;workingCapital=nextWorkingCapital;
    const cashBeforeFinance=operatingSurplus-tax-workingCapitalChange;
    const fixedObligations=fixedPayments+revenuePayments+ccuPayments;
    const cashBeforeParticipation=cashBeforeFinance-fixedObligations-renewalDeposit-renewalShortfall;
    let surplusPayments=0;
    for(const f of financeRows.filter(x=>x.type==='surplusCap')){
      const annualAvailable=Math.max(0,cashBeforeParticipation-surplusPayments);
      const floorAvailable=Math.max(0,cash+cashBeforeParticipation-surplusPayments-positive(s.capital.cashFloor));
      const p=year>f.graceYears&&year<=f.termYears?Math.min(f.remainingCap,Math.min(annualAvailable,floorAvailable)*percentage(f.revenueSharePct)/100):0;
      surplusPayments+=p;f.remainingCap-=p;f.principalOutstanding=Math.max(0,f.principal-sum(f.payments)-p);f.payments.push(p);f.charges.push(0);
    }
    const financePayments=fixedObligations+surplusPayments,netCash=cashBeforeParticipation-surplusPayments,openingCash=cash;cash+=netCash;
    years.push({year,ramp,inflation,services,trainingRevenue,heatRevenue,revenue:income,payroll,nonPayroll,variable,trainingCost,operatingCosts,operatingSurplus,financeCharge,depreciation,assessableGrant,taxableBeforeLoss,lossOpening,lossUsed,taxable,tax,lossClosing:taxLoss,workingCapital,workingCapitalChange,cashBeforeFinance,fixedPayments,revenuePayments,surplusPayments,ccuPayments,financePayments,cashBeforeParticipation,renewalTarget,renewalDeposit,reserveOpening,reserveDraw,replacementCost,renewalShortfall,reserve,openingCash,netCash,cash,postRenewalCover:financePayments>0?(cashBeforeFinance-renewalDeposit-renewalShortfall)/financePayments:null});
  }
  const finance={rows:financeRows.map(f=>({...f,totalPayments:sum(f.payments),totalFinanceCharge:sum(f.charges),outstanding:f.principalOutstanding,unpaidCap:['revenueCap','surplusCap'].includes(f.type)?f.remainingCap:0,annualReturnPct:f.schedule?.annualReturnPct??(f.remainingCap<0.01&&f.principal>0?annualReturn([-f.principal,...f.payments])*100:null)})),initialProceeds:financeProceeds,totalPayments:sum(years.map(y=>y.financePayments)),outstanding:sum(financeRows.map(f=>f.principalOutstanding))};
  const lowestCash=Math.min(capital.openingCash,...years.map(y=>y.cash));
  const floor=positive(s.capital.cashFloor),cashGap=Math.max(0,floor-lowestCash);
  const year3=years[Math.min(2,years.length-1)],last=years.at(-1),modelComplete=validation.complete&&staffing.complete;
  const summary={forecastYears:horizon,reportYear:year3.year,installation,initialFunding:capital.required,initialGap:capital.initialGap,openingCash:capital.openingCash,lowestCash,cashFloor:floor,additionalCapital:cashGap,year3NetCash:year3.netCash,year3Revenue:year3.revenue,year3OperatingCost:year3.operatingCosts,year3FinancePayments:year3.financePayments,year3Tax:year3.tax,year3WorkingCapital:year3.workingCapitalChange,year3Renewal:year3.renewalDeposit+year3.renewalShortfall,annualStaffCost:staffing.total,staffingComplete:staffing.complete,annualRevenue:revenue.total,annualRenewal:renewal.firstAnnualDeposit,lastCash:last.cash,lastReserve:last.reserve,unpaidFinance:finance.outstanding,modelComplete,meetsCashFloor:cashGap<0.01,financiallyCovered:modelComplete&&cashGap<0.01,portfolioInitialFunding:capital.required*s.nodes,portfolioAdditionalCapital:cashGap*s.nodes,portfolioStaffFte:staffing.fte*s.nodes,portfolioRevenue:revenue.total*s.nodes};
  return {state,validation,capital,staffing,revenue,training,heat,participation,operations,finance,renewal,years,summary};
}

export function exportScenario(raw){return JSON.stringify(normaliseState(raw),null,2);}
export function importScenario(jsonText){
  if(typeof jsonText!=='string'||jsonText.length>1000000)throw new Error('Choose a scenario JSON file smaller than 1 MB.');
  const raw=JSON.parse(jsonText),result=validateState(raw);
  if(!result.valid)throw new Error(result.errors.map(e=>`${e.field}: ${e.message}`).join('\n'));
  return normaliseState(raw);
}

const INPUT_LABELS={
  name:'Local plan name',nodes:'Number of similar nodes',schemaVersion:'Scenario format version',
  cost:'Installation cost',renewalYears:'Renewal saving horizon',taxYears:'Tax deduction period',workingCash:'Starting cash target',cashFloor:'Minimum available cash',memberEquity:'Member capital',privateEquity:'Private risk capital',publicGrant:'Public capital grant',donations:'Capital gifts',confirmedPct:'Non-loan capital confirmed',
  type:'Financing instrument',principal:'Amount advanced',ratePct:'Annual financing rate',markupPct:'Total financing charge',termYears:'Total term',graceYears:'Initial principal grace',revenueSharePct:'Revenue or cash share',returnCapPct:'Maximum total receipts as a share of principal',residual:'Final lease purchase payment',confirmed:'Financing commitment signed',redemptionApproved:'CCU redemption arrangement approved',
  people:'People',hoursPerWeek:'Paid hours per person each week',weeksPerYear:'Paid weeks each year',awardRate:'Ordinary award hourly rate',premiumPct:'Addition above award',casual:'Casual engagement',casualLoadingPct:'Casual loading',superPct:'Superannuation rate',superEarningsPct:'Qualifying earnings share',superExceptionReviewed:'Special super treatment reviewed',superExceptionBasis:'Basis for the special super treatment',leaveLoadingPct:'Annual leave loading',leaveWeeks:'Weeks attracting leave loading',otherOncostPct:'Other employer costs',penaltiesAnnual:'Extra penalties and allowances per person',award:'Applicable award and effective date',classification:'Award classification',verified:'Award classification verified',
  units:'Planned customer units',unitPrice:'Price per customer unit',periods:'Payments per year',confirmedUnits:'Signed customer units',contractYears:'Years covered by the signed agreement',indexationConfirmed:'Price indexation agreed',
  route:'Training delivery route',places:'Training places per year',subsidyPerPlace:'Approved subsidy per place',providerSharePct:'Share received by the node',completionPct:'Subsidy milestone payment share',costPerPlace:'Extra delivery cost per place',studentFee:'Student fee per place',employerFee:'Employer contribution per place',fundingConfirmed:'Funding agreement confirmed',providerEligible:'Provider eligibility checked',learnersEligible:'Learner eligibility checked',courseEligible:'Course eligibility checked',agreementSigned:'Provider delivery agreement signed',registrationConfirmed:'Own RTO registration verified',confirmedFeePlaces:'Places with committed fee payers',feeContractYears:'Years covered by fee commitments',fundingYears:'Years covered by funding commitment',fundingIndexationConfirmed:'Subsidy indexation agreed',feeIndexationConfirmed:'Fee indexation agreed',assumeFundingRenewal:'Assume future funding renewal in planned view',qualification:'Training course or qualification',provider:'Partner provider',
  itKw:'IT electrical load in kW',powerOverhead:'Facility electricity multiplier',loadPct:'Average IT load',energyRate:'Electricity cost per kWh',demandCharges:'Annual demand and network charges',premises:'Premises cost each year',connectivity:'Connectivity cost each year',maintenance:'Maintenance cost each year',insuranceLegal:'Insurance, accounting and legal cost each year',cyber:'Cyber and security cost each year',publicProgram:'Public programme operating cost each year',federation:'Federation service cost each year',automationRecurring:'Automation service cost each year',variablePct:'Variable delivery cost share of receipts',otherAnnual:'Other annual operating cost',
  capturePct:'Heat recovery share',usePct:'Share of recovered heat used',salesEnabled:'Include a heat sale agreement',pricePerKwh:'Contracted heat price per useful kWh',buyerConfirmed:'Heat buyer agreement signed',communityValueRate:'Recipient avoided heating cost per kWh',
  hoursPerMonth:'Voluntary hours per participant per month',supervisionHoursPerYear:'Planned paid supervision hours',automationHoursPerWeek:'Task hours released by automation each week',xrSupportedPlaces:'XR and AI supported learning places',
  years:'Forecast years',inflationPct:'Annual change in prices and operating costs',rampYear1Pct:'First-year service volume',rampYear2Pct:'Second-year service volume',rampYear3Pct:'Third and later service volume',debtorDays:'Days before customers pay',creditorDays:'Days before non-payroll bills are paid',taxPct:'Illustrative income tax rate',taxExempt:'Use an eligible tax exemption',exemptionConfirmed:'Tax exemption confirmed',grantTaxablePct:'Capital grant assessable share',donationTaxablePct:'Capital gift assessable share',setupTaxDeduction:'Approved initial setup deduction',renewalInflationPct:'Annual increase in replacement cost',renewalFundingPct:'Renewal saving target funded',replacementDraws:'Make scenario replacement purchases',useConfirmedOnly:'Use signed commitments in the forecast'
};
const colName=n=>{let s='';for(let i=n;i>0;i=Math.floor((i-1)/26))s=String.fromCharCode(65+(i-1)%26)+s;return s;};
const fmtMoney='"A$"#,##0;("A$"#,##0);"-"';
const fmtNumber='#,##0.00;(#,##0.00);"-"';
const fmtInteger='#,##0;(#,##0);"-"';
const quoteSheet=s=>`'${s.replaceAll("'","''")}'`;
const getPath=(obj,path)=>path.split('.').reduce((v,k)=>v!==null&&v!==undefined&&Object.hasOwn(v,k)?v[k]:undefined,obj);
const putPath=(obj,path,value)=>{const keys=path.split('.');if(keys.some(k=>['__proto__','prototype','constructor'].includes(k)))throw new Error('The spreadsheet contains an unsupported input key.');let cursor=obj;for(let i=0;i<keys.length-1;i++){const key=keys[i];if(cursor[key]===undefined)cursor[key]=/^\d+$/.test(keys[i+1])?[]:{};cursor=cursor[key];}cursor[keys.at(-1)]=value;};

export function makeWorkbookSpec(raw=DEFAULT_STATE){
  const s=normaliseState(raw),result=calculate(s),full=calculate({...s,forecast:{...s.forecast,years:40}}),sheets=[],inputMap=[],refs={};
  const sheet=(name,widths={})=>{const x={name,cells:[],widths:{A:3,B:45,C:19,...widths},freezeRows:5};sheets.push(x);return x;};
  const cell=(sh,address,value,formula=null,style='',format=null)=>{const c={address,value,formula,style,format};sh.cells.push(c);return `${quoteSheet(sh.name)}!${address}`;};
  const title=(sh,label,note)=>{cell(sh,'B2',label,null,'title');cell(sh,'B3',note??'Australian dollars. Each row shows the calculation behind the local plan.',null,'note');};
  const summary=sheet('Summary',{B:52,C:24,E:48,F:24}),inputs=sheet('Inputs',{B:53,C:23,D:16,E:3,F:88,G:40}),people=sheet('People',{B:38,C:17,D:17,E:17,F:18,G:18,H:18,I:18,J:18,K:18,L:18,M:18,N:36}),services=sheet('Services',{B:47,C:21,D:21,E:21,F:17,G:22,H:22,I:22}),finance=sheet('Finance',{B:44,C:21}),renewal=sheet('Renewal',{B:45,C:21}),cash=sheet('Cash flow',{B:42,C:21});
  for(const sh of [finance,renewal,cash])for(let c=4;c<=43;c++)sh.widths[colName(c)]=19;
  title(inputs,'Local plan inputs','Blue values can be edited. Save an XML Spreadsheet copy to bring changed inputs back into the website.');
  ['Setting','Value','Unit','','Meaning','Input key'].forEach((h,i)=>cell(inputs,`${colName(i+2)}5`,h,null,'header'));
  let inputRow=6;
  const flatten=(value,path='')=>{
    for(const [k,v]of Object.entries(value)){
      const p=path?`${path}.${k}`:k;
      if(v!==null&&typeof v==='object'){flatten(v,p);continue;}
      const key=p.split('.').at(-1);
      const parts=p.split('.'),section=parts[0],row=/^\d+$/.test(parts[1]??'')?s[section][Number(parts[1])]:null;
      const label=`${row?row.label+' / ':section!=='name'&&section!=='nodes'&&section!=='schemaVersion'?section+' / ':''}${INPUT_LABELS[key]??key}`;
      const type=v===null?'nullableNumber':typeof v,number=typeof v==='number',isMoney=number&&!/Pct|Years|Days|years|nodes|people|hours|weeks|units|places|periods|Kw|Overhead|schemaVersion|xrSupported/i.test(key);
      const unit=key.endsWith('Pct')?'percent':/Years|years/.test(key)?'years':/Days/.test(key)?'days':type==='boolean'?'1 yes, 0 no':isMoney?'AUD':number?'number':type==='nullableNumber'?'AUD / hour':'text';
      const help=FIELD_HELP[`${section}.${key}`]??(section==='assets'&&key==='cost'?'Source planning allowance. Replace it with the scoped supplier quote.':section==='finance'?'Terms entered for this particular instrument. Match the signed agreement.':section==='staff'?'Enter the applicable roster and payroll terms for this role.':section==='services'?'Enter the local quantity, price and signed customer evidence.':'Enter the setting used by this local plan.');
      cell(inputs,`B${inputRow}`,label);cell(inputs,`C${inputRow}`,type==='boolean'?(v?1:0):v,null,key==='schemaVersion'?'note':'input',number||type==='nullableNumber'?(isMoney||type==='nullableNumber'?fmtNumber:fmtNumber):null);
      cell(inputs,`D${inputRow}`,unit,null,'note');cell(inputs,`F${inputRow}`,help,null,'note');cell(inputs,`G${inputRow}`,p,null,'note');
      refs[p]=`'Inputs'!$C$${inputRow}`;inputMap.push({path:p,sheet:'Inputs',address:`C${inputRow}`,row:inputRow,type,label});inputRow++;
    }
  };
  flatten(s);
  const R=p=>refs[p];
  const link=(sh,addr,path,format=null)=>cell(sh,addr,getPath(s,path),`=${R(path)}`,'linked',format);
  const formula=(sh,addr,f,value=0,format=fmtMoney)=>cell(sh,addr,value,`=${f}`,'formula',format);
  const activePrincipal=i=>`IF(${R('forecast.useConfirmedOnly')}=1,IF(${R(`finance.${i}.confirmed`)}=1,${R(`finance.${i}.principal`)},0),${R(`finance.${i}.principal`)})`;
  const cashRows={year:5,inflation:6,ramp:7,revenue:9,services:10,trainingRevenue:11,heatRevenue:12,payroll:14,nonPayroll:15,variable:16,trainingCost:17,operatingCosts:18,operatingSurplus:20,financeCharge:22,depreciation:23,assessableGrant:24,taxableBeforeLoss:25,lossOpening:26,lossUsed:27,taxable:28,tax:29,lossClosing:30,workingCapital:32,workingCapitalChange:33,cashBeforeFinance:35,fixedPayments:37,revenuePayments:38,ccuPayments:39,cashBeforeParticipation:43,surplusPayments:44,financePayments:45,renewalDeposit:40,renewalShortfall:41,netCash:47,openingCash:48,cash:49,reserveOpening:51,reserveDraw:52,replacementCost:53,reserve:54,renewalTarget:55};
  const CF=(key,y)=>`'Cash flow'!${colName(y+3)}${cashRows[key]}`;
  title(people,'Paid work at the applicable award rate','The ordinary award rate plus the selected 0–15% addition, with employer costs shown separately.');
  ['Role','Paid hours','Award rate','Extra above award','Ordinary pay','Casual loading','Leave loading','Penalties and allowances','Gross pay','Super','Other employer costs','Total annual cost','Award and classification'].forEach((h,i)=>cell(people,`${colName(i+2)}5`,h,null,'header'));
  const pStart=6,pEnd=5+s.staff.length;
  s.staff.forEach((p,i)=>{
    const row=pStart+i,q=k=>R(`staff.${i}.${k}`),v=result.staffing.rows[i];cell(people,`B${row}`,p.label);
    formula(people,`C${row}`,`${q('people')}*${q('hoursPerWeek')}*${q('weeksPerYear')}`,v.paidHours,fmtNumber);
    formula(people,`D${row}`,`IF(${q('awardRate')}="","",${q('awardRate')})`,p.awardRate??'',fmtNumber);link(people,`E${row}`,`staff.${i}.premiumPct`,fmtNumber);
    formula(people,`F${row}`,`C${row}*IF(D${row}="",0,D${row})*(1+E${row}/100)`,v.ordinary);
    formula(people,`G${row}`,`IF(${q('casual')}=1,F${row}*${q('casualLoadingPct')}/100,0)`,v.casualLoading);
    formula(people,`H${row}`,`IF(${q('casual')}=1,0,${q('people')}*${q('hoursPerWeek')}*${q('leaveWeeks')}*IF(D${row}="",0,D${row})*(1+E${row}/100)*${q('leaveLoadingPct')}/100)`,v.leaveLoading);
    formula(people,`I${row}`,`${q('people')}*${q('penaltiesAnnual')}`,v.penalties);
    formula(people,`J${row}`,`SUM(F${row}:I${row})`,v.gross);
    formula(people,`K${row}`,`J${row}*${q('superEarningsPct')}/100*${q('superPct')}/100`,v.superannuation);
    formula(people,`L${row}`,`J${row}*${q('otherOncostPct')}/100`,v.otherOncosts);
    formula(people,`M${row}`,`SUM(J${row}:L${row})`,v.total);
    formula(people,`N${row}`,`IF(C${row}=0,"Inactive",IF(AND(D${row}>0,${q('verified')}=1,${q('award')}<>"",${q('classification')}<>"",OR(AND(${q('superPct')}>=12,${q('superEarningsPct')}>=100),AND(${q('superExceptionReviewed')}=1,${q('superExceptionBasis')}<>""))),"Costed","Enter payroll evidence"))`,v.paidHours===0?'Inactive':v.complete?'Costed':'Enter payroll evidence',null);
  });
  const pTotal=pEnd+2;cell(people,`B${pTotal}`,'Total',null,'total');
  for(const k of ['C','F','G','H','I','J','K','L','M'])formula(people,`${k}${pTotal}`,s.staff.length?`SUM(${k}${pStart}:${k}${pEnd})`:'0',sum(result.staffing.rows.map((p)=>({C:p.paidHours,F:p.ordinary,G:p.casualLoading,H:p.leaveLoading,I:p.penalties,J:p.gross,K:p.superannuation,L:p.otherOncosts,M:p.total}[k]))),k==='C'?fmtNumber:fmtMoney);
  const staffTotal=`'People'!M${pTotal}`,hoursTotal=`'People'!C${pTotal}`;
  const pStatus=pTotal+2;cell(people,`B${pStatus}`,'Roles needing payroll evidence');formula(people,`C${pStatus}`,s.staff.length?`COUNTIFS(N${pStart}:N${pEnd},"Enter payroll evidence")`:'0',result.staffing.rows.filter(p=>!p.complete).length,fmtInteger);
  const pRosterStatus=pStatus+1,rosterStatus=result.staffing.paidHours===0?'Enter paid operating hours':result.staffing.complete?'Costed':'Enter payroll evidence';
  cell(people,`B${pRosterStatus}`,'Paid roster status');formula(people,`C${pRosterStatus}`,`IF(${hoursTotal}<=0,"Enter paid operating hours",IF(C${pStatus}>0,"Enter payroll evidence","Costed"))`,rosterStatus,null);
  title(services,'Services, learning and operating bills','Quantities and prices belong to this local plan. Heat benefits and voluntary hours have their own account.');
  ['Service','Planned units','Signed units','Unit price','Payments per year','Planned annual income','Signed annual income','Income used'].forEach((h,i)=>cell(services,`${colName(i+2)}5`,h,null,'header'));
  s.services.forEach((p,i)=>{
    const row=6+i,v=result.revenue.rows[i];cell(services,`B${row}`,p.label);link(services,`C${row}`,`services.${i}.units`,fmtNumber);link(services,`D${row}`,`services.${i}.confirmedUnits`,fmtNumber);link(services,`E${row}`,`services.${i}.unitPrice`,fmtMoney);link(services,`F${row}`,`services.${i}.periods`,fmtInteger);
    formula(services,`G${row}`,`C${row}*E${row}*F${row}`,v.planned);formula(services,`H${row}`,`MIN(C${row},D${row})*E${row}*F${row}`,v.confirmed);formula(services,`I${row}`,`IF(${R('forecast.useConfirmedOnly')}=1,H${row},G${row})`,s.forecast.useConfirmedOnly?v.confirmed:v.planned);
  });
  let sr=7+s.services.length;
  cell(services,`B${sr}`,'Service income total',null,'total');
  for(const k of ['G','H','I'])formula(services,`${k}${sr}`,s.services.length?`SUM(${k}6:${k}${5+s.services.length})`:'0',k==='G'?result.revenue.plannedServices:k==='H'?result.revenue.confirmedServices:result.revenue.activeServices);
  const serviceBase=`'Services'!I${sr}`;sr+=3;
  const metric=(label,f,value,format=fmtMoney)=>{const row=sr++;cell(services,`B${row}`,label);formula(services,`C${row}`,f,value,format);return `'Services'!C${row}`;};
  cell(services,`B${sr++}`,'Training places',null,'header');
  const trainingGate=metric('Funded-place eligibility',`IF(AND(OR(${R('training.route')}="partner",AND(${R('training.route')}="ownRegistered",${R('training.registrationConfirmed')}=1)),${R('training.fundingConfirmed')}=1,${R('training.providerEligible')}=1,${R('training.learnersEligible')}=1,${R('training.courseEligible')}=1,${R('training.agreementSigned')}=1),1,0)`,result.training.eligible?1:0,fmtInteger);
  const trainingPotential=metric('Potential local subsidy share',`${R('training.places')}*${R('training.subsidyPerPlace')}*${R('training.providerSharePct')}/100*${R('training.completionPct')}/100`,result.training.potentialFunding);
  const trainingFunded=metric('Activated funded-place receipts',`${trainingGate}*${trainingPotential}`,result.training.activatedFunding);
  const trainingFees=metric('Student and employer contributions',`IF(${R('forecast.useConfirmedOnly')}=1,${R('training.confirmedFeePlaces')},${R('training.places')})*(${R('training.studentFee')}+${R('training.employerFee')})`,result.training.fees);
  const trainingBase=metric('Training receipts total',`${trainingFunded}+${trainingFees}`,result.training.revenue);
  const trainingCosts=metric('Extra training delivery costs',`${R('training.places')}*${R('training.costPerPlace')}`,result.training.deliveryCost);
  sr+=2;cell(services,`B${sr++}`,'Useful heat and electricity',null,'header');
  const itKwh=metric('IT electricity in kWh',`${R('operations.itKw')}*${R('operations.loadPct')}/100*8760`,result.heat.itKwh,fmtInteger);
  const facilityKwh=metric('Facility electricity in kWh',`${itKwh}*${R('operations.powerOverhead')}`,result.heat.facilityKwh,fmtInteger);
  const recovered=metric('Recovered heat in kWh',`${itKwh}*${R('heat.capturePct')}/100`,result.heat.recoveredKwh,fmtInteger);
  const usefulHeat=metric('Useful heat delivered in kWh',`${recovered}*${R('heat.usePct')}/100`,result.heat.usefulKwh,fmtInteger);
  const communityBenefit=metric('Recipient avoided heating cost',`${usefulHeat}*${R('heat.communityValueRate')}`,result.heat.communityValue);
  const heatBase=metric('Contracted heat cash receipts',`IF(AND(${R('heat.salesEnabled')}=1,${R('heat.buyerConfirmed')}=1),${usefulHeat}*${R('heat.pricePerKwh')},0)`,result.heat.revenue);
  sr+=2;cell(services,`B${sr++}`,'Operating bills',null,'header');
  const energy=metric('Electricity bill',`${facilityKwh}*${R('operations.energyRate')}`,result.operations.energyCost);
  const fixedStart=sr-1;
  for(const k of ['demandCharges','premises','connectivity','maintenance','insuranceLegal','cyber','publicProgram','federation','automationRecurring','otherAnnual'])metric(INPUT_LABELS[k],R(`operations.${k}`),s.operations[k]);
  const fixedBase=metric('Fixed non-payroll costs',`SUM(C${fixedStart}:C${sr-1})`,result.operations.fixedOther);
  sr+=2;const fullRevenue=metric('Annual income at full entered volume',`${serviceBase}+${trainingBase}+${heatBase}`,result.revenue.total);
  const fullCosts=metric('Annual operating cost at full volume',`${fixedBase}+${staffTotal}+${trainingCosts}+${fullRevenue}*${R('operations.variablePct')}/100`,result.operations.totalAtFullVolume);
  sr+=2;cell(services,`B${sr++}`,'Participation and task time',null,'header');
  const cHours=metric('Annual voluntary C-hours',`${R('participation.people')}*${R('participation.hoursPerMonth')}*12`,result.participation.cHours,fmtInteger);
  metric('Task hours released by automation',`${R('participation.automationHoursPerWeek')}*52`,result.participation.automationHours,fmtInteger);
  metric('Paid supervision hours planned',R('participation.supervisionHoursPerYear'),result.participation.supervisionHours,fmtInteger);

  title(renewal,'Renewal savings and tax deductions','Saving for renewal is like a club setting money aside for its roof. The horizon can be reviewed as equipment continues to serve.');
  for(let y=1;y<=40;y++)cell(renewal,`${colName(y+3)}5`,y,null,'header',fmtInteger);
  const renewalBlocks=[];
  s.assets.forEach((a,i)=>{
    const start=7+i*6,base=R(`assets.${i}.cost`),ry=R(`assets.${i}.renewalYears`),ty=R(`assets.${i}.taxYears`);
    cell(renewal,`B${start}`,a.label,null,'header');
    const targetRow=start+1,replacementRow=start+2,depreciationRow=start+3;
    cell(renewal,`B${targetRow}`,'Annual saving target');cell(renewal,`B${replacementRow}`,'Replacement purchase');cell(renewal,`B${depreciationRow}`,'Tax deduction allowance');
    for(let y=1;y<=40;y++){
      const c=colName(y+3),last=`IF(AND(${R('forecast.replacementDraws')}=1,${ry}>0),IF(${ry}>0,INT((${c}$5-1)/${ry})*${ry},0),0)`;
      const target=a.renewalYears? a.cost*(1+s.forecast.renewalInflationPct/100)**(Math.ceil(y/a.renewalYears)*a.renewalYears)/a.renewalYears:0;
      const replace=s.forecast.replacementDraws&&a.renewalYears>0&&y%a.renewalYears===0?a.cost*(1+s.forecast.renewalInflationPct/100)**y:0;
      const ly=s.forecast.replacementDraws&&a.renewalYears>0?Math.floor((y-1)/a.renewalYears)*a.renewalYears:0;
      const depreciation=a.taxYears>0&&y-ly<=a.taxYears?a.cost*(1+s.forecast.renewalInflationPct/100)**ly/a.taxYears:0;
      formula(renewal,`${c}${targetRow}`,`IF(${ry}>0,${base}*(1+${R('forecast.renewalInflationPct')}/100)^(ROUNDUP(${c}$5/${ry},0)*${ry})/${ry},0)`,target);
      formula(renewal,`${c}${replacementRow}`,`IF(${ry}>0,IF(AND(${R('forecast.replacementDraws')}=1,MOD(${c}$5,${ry})=0),${base}*(1+${R('forecast.renewalInflationPct')}/100)^${c}$5,0),0)`,replace);
      formula(renewal,`${c}${depreciationRow}`,`IF(${ty}>0,IF(${c}$5-${last}<=${ty},${base}*(1+${R('forecast.renewalInflationPct')}/100)^${last}/${ty},0),0)`,depreciation);
    }
    renewalBlocks.push({targetRow,replacementRow,depreciationRow});
  });
  const renewalTotal=9+s.assets.length*6;cell(renewal,`B${renewalTotal}`,'Total renewal target',null,'total');cell(renewal,`B${renewalTotal+1}`,'Total replacement purchases',null,'total');cell(renewal,`B${renewalTotal+2}`,'Total tax deduction allowances',null,'total');
  for(let y=1;y<=40;y++)for(const [offset,key,value]of [[0,'targetRow',full.years[y-1].renewalTarget],[1,'replacementRow',full.years[y-1].replacementCost],[2,'depreciationRow',full.years[y-1].depreciation]])formula(renewal,`${colName(y+3)}${renewalTotal+offset}`,renewalBlocks.length?renewalBlocks.map(b=>`${colName(y+3)}${b[key]}`).join('+'):'0',value);

  title(finance,'Financing schedules','Each instrument has its own amount, timing and end point. The forecast sums the payments due in each year.');
  for(let y=1;y<=40;y++)cell(finance,`${colName(y+3)}5`,y,null,'header',fmtInteger);
  const finBlocks=[],maxYear=40;
  s.finance.forEach((f,i)=>{
    const start=7+i*16,q=k=>R(`finance.${i}.${k}`),r=result.finance.rows[i],sched=full.finance.rows[i];
    cell(finance,`B${start}`,f.label,null,'header');
    const defs={principal:start+1,annualRate:start+2,payment:start+4,charge:start+5,balance:start+6,cumulative:start+7,cap:start+8,fixed:start+10,revenue:start+11,surplus:start+12,ccu:start+13};
    cell(finance,`B${defs.principal}`,'Active advance');formula(finance,`C${defs.principal}`,activePrincipal(i),r.principal);
    const P=`$C$${defs.principal}`,T=q('termYears'),G=q('graceYears'),rate=`IF(${q('type')}="zeroInterest",0,${q('ratePct')}/100)`,n=`(${T}-${G})`,resid=`IF(${q('type')}="lease",${q('residual')},0)`;
    const annuity=`IF(${rate}=0,(${P}-${resid})/${n},(${P}-${resid}/(1+${rate})^${n})*${rate}/(1-(1+${rate})^(-${n})))`;
    cell(finance,`B${defs.annualRate}`,'Effective annual return');
    formula(finance,`C${defs.payment}`,`-${P}`,-r.principal);
    formula(finance,`C${defs.fixed}`,`-${P}`,-r.principal);
    const isSchedule=`OR(${q('type')}="fixedMarkup",${q('type')}="fixedRate",${q('type')}="zeroInterest",${q('type')}="publicLoan",${q('type')}="lease")`;
    formula(finance,`C${defs.annualRate}`,`IF(${P}=0,0,IF(${isSchedule},IRR(C${defs.fixed}:AQ${defs.fixed})*100,0))`,r.schedule?.annualReturnPct??0,fmtNumber);
    for(const [key,label]of Object.entries({payment:'Total payment',charge:'Finance charge allowance',balance:'Finance balance',cumulative:'Cumulative payments',cap:'Unpaid capped amount',fixed:'Loan and lease payments',revenue:'Revenue participation',surplus:'Available-cash participation',ccu:'CCU distributions and redemption'}))cell(finance,`B${defs[key]}`,label);
    for(let y=1;y<=maxYear;y++){
      const c=colName(y+3),prev=colName(y+2),active=`AND(${c}$5>${G},${c}$5<=${T})`,priorTotal=y===1?'0':`${prev}${defs.cumulative}`,remain=`MAX(0,${P}*${q('returnCapPct')}/100-${priorTotal})`;
      const scheduled=`IF(${c}$5>${T},0,IF(${q('type')}="fixedMarkup",IF(${c}$5<=${G},0,${P}*(1+${q('markupPct')}/100)/${n}),IF(${c}$5<=${G},${P}*${rate},${annuity})+IF(${c}$5=${T},${resid},0)))`;
      const revenuePayment=`IF(${active},MIN(${remain},N(${CF('revenue',y)})*${q('revenueSharePct')}/100),0)`;
      const earlierSurplus=finBlocks.length?finBlocks.map(b=>`${c}${b.surplus}`).join('+'):'0';
      const available=`MIN(MAX(0,N(${CF('cashBeforeParticipation',y)})-(${earlierSurplus})),MAX(0,N(${CF('openingCash',y)})+N(${CF('cashBeforeParticipation',y)})-(${earlierSurplus})-${R('capital.cashFloor')}))`;
      const surplusPayment=`IF(${active},MIN(${remain},${available}*${q('revenueSharePct')}/100),0)`;
      const ccuPayment=`IF(${c}$5<=${T},${P}*${q('ratePct')}/100+IF(AND(${c}$5=${T},${q('redemptionApproved')}=1),${P},0),0)`;
      const payment=`SUM(${c}${defs.fixed}:${c}${defs.ccu})`;
      formula(finance,`${c}${defs.payment}`,payment,sched.payments[y-1]??0);
      const opening=y===1?P:`${prev}${defs.balance}`;
      formula(finance,`${c}${defs.charge}`,`IF(AND(${isSchedule},${c}$5<=${T}),${opening}*$C$${defs.annualRate}/100,0)`,sched.charges[y-1]??0);
      formula(finance,`${c}${defs.cumulative}`,`${priorTotal}+${c}${defs.payment}`,sum(sched.payments.slice(0,y)));
      const bal=f.schedule?.years?.[y-1]?.balance;
      formula(finance,`${c}${defs.balance}`,`IF(${isSchedule},MAX(0,${opening}+${c}${defs.charge}-${c}${defs.payment}),IF(${q('type')}="ccu",IF(AND(${c}$5>=${T},${q('redemptionApproved')}=1),0,${P}),MAX(0,${P}-${c}${defs.cumulative})))`,sched.schedule?.years[y-1]?.balance??(sched.schedule?0:f.type==='ccu'?(y>=f.termYears&&f.redemptionApproved?0:r.principal):Math.max(0,r.principal-sum(sched.payments.slice(0,y)))));
      formula(finance,`${c}${defs.cap}`,`IF(OR(${q('type')}="revenueCap",${q('type')}="surplusCap"),MAX(0,${P}*${q('returnCapPct')}/100-${c}${defs.cumulative}),0)`,['revenueCap','surplusCap'].includes(f.type)?Math.max(0,r.principal*f.returnCapPct/100-sum(sched.payments.slice(0,y))):0);
      for(const [kind,condition,expression]of [['fixed',isSchedule,scheduled],['revenue',`${q('type')}="revenueCap"`,revenuePayment],['surplus',`${q('type')}="surplusCap"`,surplusPayment],['ccu',`${q('type')}="ccu"`,ccuPayment]])formula(finance,`${c}${defs[kind]}`,`IF(${condition},${expression},0)`,(kind==='fixed'&&r.schedule)||(kind==='revenue'&&f.type==='revenueCap')||(kind==='surplus'&&f.type==='surplusCap')||(kind==='ccu'&&f.type==='ccu')?sched.payments[y-1]??0:0);
    }
    finBlocks.push(defs);
  });
  const ft=10+s.finance.length*16;
  const finTotals={fixed:ft,revenue:ft+1,ccu:ft+2,surplus:ft+3,charge:ft+4,balance:ft+5,payment:ft+6};
  for(const [key,row]of Object.entries(finTotals)){
    cell(finance,`B${row}`,{fixed:'Loan and lease payments total',revenue:'Revenue participation total',ccu:'CCU payments total',surplus:'Available-cash participation total',charge:'Finance charge allowance total',balance:'Finance balance total',payment:'All finance payments'}[key],null,'total');
    for(let y=1;y<=40;y++)formula(finance,`${colName(y+3)}${row}`,finBlocks.length?finBlocks.map(b=>`${colName(y+3)}${b[key]}`).join('+'):'0',key==='balance'?sum(full.finance.rows.map(f=>f.schedule?.years[y-1]?.balance??0)):full.years[y-1][{fixed:'fixedPayments',revenue:'revenuePayments',ccu:'ccuPayments',surplus:'surplusPayments',charge:'financeCharge',payment:'financePayments'}[key]]??0);
  }

  title(cash,'Annual cash forecast','Income pays for people and bills, finance and renewal. A shortfall identifies additional funding or changes to the local plan.');
  const assetSum=s.assets.length?s.assets.map((a,i)=>R(`assets.${i}.cost`)).join('+'):'0';
  const nonDebt=`(${R('capital.memberEquity')}+${R('capital.privateEquity')}+${R('capital.publicGrant')}+${R('capital.donations')})*IF(${R('forecast.useConfirmedOnly')}=1,${R('capital.confirmedPct')}/100,1)`;
  const openingExpr=`${nonDebt}+${s.finance.length?s.finance.map((f,i)=>activePrincipal(i)).join('+'):'0'}-(${assetSum})`;
  cell(cash,'B4','Initial available cash');formula(cash,'C4',openingExpr,result.capital.openingCash);
  for(const [key,row]of Object.entries(cashRows))cell(cash,`B${row}`,({year:'Operating year',inflation:'Price and cost factor',ramp:'Service volume factor',revenue:'Total operating income',services:'Customer and sponsor income',trainingRevenue:'Training income',heatRevenue:'Contracted heat receipts',payroll:'Paid staffing',nonPayroll:'Fixed operating bills',variable:'Variable delivery costs',trainingCost:'Extra training delivery costs',operatingCosts:'Total operating costs',operatingSurplus:'Income after operating costs',financeCharge:'Finance charge tax allowance',depreciation:'Asset deduction allowance',assessableGrant:'Assessable capital support',taxableBeforeLoss:'Taxable result before losses',lossOpening:'Losses brought forward',lossUsed:'Losses used',taxable:'Taxable amount',tax:'Income tax',lossClosing:'Losses carried forward',workingCapital:'Cash tied up in payment timing',workingCapitalChange:'Change in payment timing cash',cashBeforeFinance:'Cash before financing and renewal',fixedPayments:'Loan and lease payments',revenuePayments:'Revenue-linked payments',ccuPayments:'CCU payments',renewalDeposit:'Money saved for renewal',renewalShortfall:'Replacement cost above reserve',cashBeforeParticipation:'Cash before available-cash sharing',surplusPayments:'Available-cash linked payments',financePayments:'Total financing payments',netCash:'Cash added or used this year',openingCash:'Opening available cash',cash:'Closing available cash',reserveOpening:'Opening renewal reserve',reserveDraw:'Renewal reserve used',replacementCost:'Replacement purchases',reserve:'Closing renewal reserve',renewalTarget:'Full annual renewal saving target'})[key],null,['revenue','operatingCosts','operatingSurplus','cashBeforeFinance','financePayments','netCash','cash','reserve'].includes(key)?'total':'');
  for(let y=1;y<=40;y++){
    const c=colName(y+3),previous=colName(y+2),v=full.years[y-1],inHorizon=y<=s.forecast.years;
    const at=k=>`${c}${cashRows[k]}`,pr=k=>`${previous}${cashRows[k]}`,fn=k=>`'Finance'!${c}${finTotals[k]}`,rn=n=>`'Renewal'!${c}${renewalTotal+n}`;
    formula(cash,`${c}5`,`IF(${y}<=${R('forecast.years')},${y},"")`,inHorizon?y:'',fmtInteger);
    const put=(key,expression,format=fmtMoney)=>formula(cash,at(key),`IF(${c}$5="","",${expression})`,inHorizon?(v[key]??0):'',format);
    put('inflation',`(1+${R('forecast.inflationPct')}/100)^(${c}$5-1)`,fmtNumber);
    put('ramp',`IF(${c}$5=1,${R('forecast.rampYear1Pct')},IF(${c}$5=2,${R('forecast.rampYear2Pct')},${R('forecast.rampYear3Pct')}))/100`,fmtNumber);
    const confirmedServices=s.services.length?s.services.map((r,i)=>`IF(${c}$5<=${R(`services.${i}.contractYears`)},'Services'!H${6+i}*IF(${R(`services.${i}.indexationConfirmed`)}=1,${at('inflation')},1),0)`).join('+'):'0';
    put('services',`IF(${R('forecast.useConfirmedOnly')}=1,${confirmedServices},${serviceBase}*${at('inflation')})*${at('ramp')}`);
    const fundedExpr=`IF(OR(${c}$5<=${R('training.fundingYears')},AND(${R('forecast.useConfirmedOnly')}=0,${R('training.assumeFundingRenewal')}=1)),${trainingFunded}*IF(${R('training.fundingIndexationConfirmed')}=1,${at('inflation')},1),0)`;
    const feeExpr=`IF(${R('forecast.useConfirmedOnly')}=1,IF(${c}$5<=${R('training.feeContractYears')},${trainingFees}*IF(${R('training.feeIndexationConfirmed')}=1,${at('inflation')},1),0),${trainingFees}*${at('inflation')})`;
    put('trainingRevenue',`(${fundedExpr}+${feeExpr})*${at('ramp')}`);put('heatRevenue',`IF(${c}$5<=${R('heat.contractYears')},${heatBase}*IF(${R('heat.indexationConfirmed')}=1,${at('inflation')},1),0)`);put('revenue',`SUM(${at('services')}:${at('heatRevenue')})`);
    put('payroll',`${staffTotal}*${at('inflation')}`);put('nonPayroll',`${fixedBase}*${at('inflation')}`);put('variable',`${at('revenue')}*${R('operations.variablePct')}/100`);put('trainingCost',`${trainingCosts}*${at('ramp')}*${at('inflation')}`);put('operatingCosts',`SUM(${at('payroll')}:${at('trainingCost')})`);put('operatingSurplus',`${at('revenue')}-${at('operatingCosts')}`);
    put('financeCharge',fn('charge'));put('depreciation',rn(2));put('assessableGrant',`IF(${c}$5=1,(${R('capital.publicGrant')}*${R('forecast.grantTaxablePct')}/100+${R('capital.donations')}*${R('forecast.donationTaxablePct')}/100)*IF(${R('forecast.useConfirmedOnly')}=1,${R('capital.confirmedPct')}/100,1),0)`);
    put('taxableBeforeLoss',`${at('operatingSurplus')}-${at('financeCharge')}-${at('depreciation')}+${at('assessableGrant')}-IF(${c}$5=1,${R('forecast.setupTaxDeduction')},0)`);
    put('lossOpening',y===1?'0':pr('lossClosing'));put('lossUsed',`MIN(${at('lossOpening')},MAX(0,${at('taxableBeforeLoss')}))`);put('taxable',`MAX(0,${at('taxableBeforeLoss')}-${at('lossUsed')})`);put('tax',`${at('taxable')}*IF(AND(${R('forecast.taxExempt')}=1,${R('forecast.exemptionConfirmed')}=1),0,${R('forecast.taxPct')}/100)`);put('lossClosing',`${at('lossOpening')}-${at('lossUsed')}+MAX(0,-${at('taxableBeforeLoss')})`);
    put('workingCapital',`${at('revenue')}*${R('forecast.debtorDays')}/365-(${at('nonPayroll')}+${at('variable')}+${at('trainingCost')})*${R('forecast.creditorDays')}/365`);put('workingCapitalChange',`${at('workingCapital')}-${y===1?'0':pr('workingCapital')}`);put('cashBeforeFinance',`${at('operatingSurplus')}-${at('tax')}-${at('workingCapitalChange')}`);
    for(const [key,kind]of [['fixedPayments','fixed'],['revenuePayments','revenue'],['ccuPayments','ccu'],['surplusPayments','surplus']])put(key,fn(kind));
    put('renewalTarget',rn(0));put('renewalDeposit',`${at('renewalTarget')}*${R('forecast.renewalFundingPct')}/100`);put('reserveOpening',y===1?'0':pr('reserve'));put('replacementCost',rn(1));put('reserveDraw',`MIN(${at('reserveOpening')}+${at('renewalDeposit')},${at('replacementCost')})`);put('renewalShortfall',`MAX(0,${at('replacementCost')}-${at('reserveOpening')}-${at('renewalDeposit')})`);put('reserve',`${at('reserveOpening')}+${at('renewalDeposit')}-${at('reserveDraw')}`);
    put('cashBeforeParticipation',`${at('cashBeforeFinance')}-${at('fixedPayments')}-${at('revenuePayments')}-${at('ccuPayments')}-${at('renewalDeposit')}-${at('renewalShortfall')}`);put('financePayments',`${at('fixedPayments')}+${at('revenuePayments')}+${at('ccuPayments')}+${at('surplusPayments')}`);put('netCash',`${at('cashBeforeParticipation')}-${at('surplusPayments')}`);put('openingCash',y===1?'$C$4':pr('cash'));put('cash',`${at('openingCash')}+${at('netCash')}`);
  }
  title(summary,'Missing Middle local financing plan','Change the blue Inputs cells. The website and this workbook use the same input names and calculation rules.');
  const SM=(row,label,expression,value,format=fmtMoney,labelExpression=null)=>{cell(summary,`B${row}`,label,labelExpression?`=${labelExpression}`:null);formula(summary,`C${row}`,expression,value,format);};
  SM(5,'Local plan',R('name'),s.name,null);SM(6,'Forecast years',R('forecast.years'),s.forecast.years,fmtInteger);
  SM(8,'Installation allowance',assetSum,result.capital.installation);SM(9,'Starting cash target',R('capital.workingCash'),s.capital.workingCash);SM(10,'Initial funding target','SUM(C8:C9)',result.capital.required);
  SM(12,'Funding entered',`${openingExpr}+(${assetSum})`,result.capital.activeFunds);SM(13,'Initial funding still needed','MAX(0,C10-C12)',result.capital.initialGap);SM(14,'Starting available cash',"'Cash flow'!C4",result.capital.openingCash);
  SM(16,'Annual income at full entered volume',fullRevenue,result.revenue.total);SM(17,'Annual staffing cost entered',staffTotal,result.staffing.total);SM(18,'Annual operating cost at full volume',fullCosts,result.operations.totalAtFullVolume);SM(19,'Planned first-year renewal saving',CF('renewalDeposit',1),result.renewal.firstAnnualDeposit);SM(20,'Full first-year renewal target',CF('renewalTarget',1),result.renewal.firstAnnualTarget);
  SM(21,'Roles needing payroll evidence',`'People'!C${pStatus}`,result.staffing.rows.filter(p=>!p.complete).length,fmtInteger);
  SM(22,'Paid full-time equivalents',`${hoursTotal}/1976`,result.staffing.fte,fmtNumber);
  SM(23,'Paid roster status',`'People'!C${pRosterStatus}`,rosterStatus,null);
  SM(24,'Lowest available cash',`MIN('Cash flow'!C4,'Cash flow'!D49:AQ49)`,result.summary.lowestCash);SM(25,'Minimum cash target',R('capital.cashFloor'),s.capital.cashFloor);SM(26,'Additional capital for the cash target','MAX(0,C25-C24)',result.summary.additionalCapital);
  SM(28,`Year ${result.summary.reportYear} cash added or used`,`INDEX('Cash flow'!D47:AQ47,1,MIN(3,${R('forecast.years')}))`,result.summary.year3NetCash,fmtMoney,`"Year "&MIN(3,${R('forecast.years')})&" cash added or used"`);SM(29,'Closing available cash',`INDEX('Cash flow'!D49:AQ49,1,${R('forecast.years')})`,result.summary.lastCash);SM(30,'Closing renewal reserve',`INDEX('Cash flow'!D54:AQ54,1,${R('forecast.years')})`,result.summary.lastReserve);
  SM(32,'Number of similar nodes',R('nodes'),s.nodes,fmtInteger);SM(33,'Initial funding across those nodes','C10*C32',result.summary.portfolioInitialFunding);SM(34,'Additional capital across those nodes','C26*C32',result.summary.portfolioAdditionalCapital);
  SM(36,'Useful heat per year in kWh',usefulHeat,result.heat.usefulKwh,fmtInteger);SM(37,'Recipient avoided heating cost',communityBenefit,result.heat.communityValue);SM(38,'Verified voluntary C-hours per year',cHours,result.participation.cHours,fmtInteger);
  cell(summary,'E8','Reading the local plan',null,'header');
  cell(summary,'E10','The installation target buys and commissions the node.',null,'note');cell(summary,'E12','The cash target funds wages and bills as services get started.',null,'note');cell(summary,'E14','Signed customers and proposals can be viewed separately.',null,'note');cell(summary,'E17','Enter the applicable award rate and classification for each role.',null,'note');cell(summary,'E20','Useful heat can be provided as a community benefit.',null,'note');cell(summary,'E23','Renewal savings fund future equipment choices.',null,'note');cell(summary,'E26','An available-cash shortfall identifies a funding requirement.',null,'note');cell(summary,'E29','The annual forecast supports a later monthly payment plan.',null,'note');cell(summary,'E32','All new prices, volumes and terms are editable local assumptions.',null,'note');
  return {schemaVersion:MODEL_VERSION,state:s,result,sheets,inputMap,cashRows,refs};
}

const xmlEscape=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const a1toR1C1=formula=>formula.replace(/(\$?)([A-Z]{1,3})(\$?)(\d+)/g,(_,a,col,b,row)=>{let n=0;for(const c of col)n=n*26+c.charCodeAt(0)-64;return `R${row}C${n}`;});
export function exportExcelXml(raw=DEFAULT_STATE){
  const spec=makeWorkbookSpec(raw),styleMap=new Map();
  const styleFor=c=>{const colour=c.style==='input'?'#2455B4':c.style==='header'?'#FFFFFF':c.formula&&c.formula.includes('!')&&c.style!=='summary'?'#16704A':'#18243B';const key=JSON.stringify([c.style,c.format,colour]);if(!styleMap.has(key))styleMap.set(key,{id:`s${styleMap.size+1}`,cell:c,colour});return styleMap.get(key).id;};
  const worksheets=spec.sheets.map(sh=>{
    const rows=new Map();for(const c of sh.cells){const m=c.address.match(/^([A-Z]+)(\d+)$/);let n=0;for(const x of m[1])n=n*26+x.charCodeAt(0)-64;const r=Number(m[2]);if(!rows.has(r))rows.set(r,[]);rows.get(r).push({...c,col:n});}
    const columns=Object.entries(sh.widths).map(([col,width])=>{let n=0;for(const c of col)n=n*26+c.charCodeAt(0)-64;return `<Column ss:Index="${n}" ss:Width="${width*5.5}"/>`;}).join('');
    const body=[...rows].sort((a,b)=>a[0]-b[0]).map(([r,cells])=>`<Row ss:Index="${r}" ss:Height="${r===2?26:20}">${cells.sort((a,b)=>a.col-b.col).map(c=>{
      const type=typeof c.value==='number'?'Number':'String',value=c.value??'';
      return `<Cell ss:Index="${c.col}" ss:StyleID="${styleFor(c)}"${c.formula?` ss:Formula="${xmlEscape(a1toR1C1(c.formula))}"`:''}><Data ss:Type="${type}">${xmlEscape(value)}</Data></Cell>`;
    }).join('')}</Row>`).join('');
    return `<Worksheet ss:Name="${xmlEscape(sh.name)}"><Table>${columns}${body}</Table><WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><Selected/><FreezePanes/><FrozenNoSplit/><SplitHorizontal>${sh.freezeRows}</SplitHorizontal><TopRowBottomPane>${sh.freezeRows}</TopRowBottomPane><ActivePane>2</ActivePane></WorksheetOptions></Worksheet>`;
  }).join('');
  const styles=[...styleMap.values()].map(({id,cell:c,colour})=>`<Style ss:ID="${id}"><Alignment ss:Vertical="Center" ss:WrapText="0"/><Font ss:FontName="Arial" ss:Size="${c.style==='title'?16:10}" ss:Color="${colour}"${['title','header','total'].includes(c.style)?' ss:Bold="1"':''}/>${c.style==='header'?'<Interior ss:Color="#25364F" ss:Pattern="Solid"/>':c.style==='input'?'<Interior ss:Color="#EEF4FE" ss:Pattern="Solid"/>':''}${c.format?`<NumberFormat ss:Format="${xmlEscape(c.format)}"/>`:''}</Style>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet" xmlns:x="urn:schemas-microsoft-com:office:excel"><DocumentProperties xmlns="urn:schemas-microsoft-com:office:office"><Title>Missing Middle local financing plan</Title></DocumentProperties><Styles>${styles}</Styles>${worksheets}</Workbook>`;
}

export function importExcelXml(xmlText){
  if(typeof xmlText!=='string'||xmlText.length>10000000)throw new Error('Choose an XML Spreadsheet file smaller than 10 MB.');
  if(/<!DOCTYPE|<!ENTITY/i.test(xmlText))throw new Error('Use an XML Spreadsheet export without external entities.');
  if(typeof DOMParser==='undefined')throw new Error('Spreadsheet import runs in a browser.');
  const doc=new DOMParser().parseFromString(xmlText,'application/xml'),ns='urn:schemas-microsoft-com:office:spreadsheet';
  if(doc.querySelector('parsererror'))throw new Error('The XML Spreadsheet could not be read.');
  const worksheet=[...doc.getElementsByTagNameNS(ns,'Worksheet')].find(x=>x.getAttributeNS(ns,'Name')==='Inputs');
  if(!worksheet)throw new Error('The workbook needs the Inputs sheet from this calculator.');
  const draft={assets:[],finance:[],staff:[],services:[]};
  const prototypeFor=path=>{const p=path.split('.');if(p.some(k=>['__proto__','prototype','constructor'].includes(k)))throw new Error('The spreadsheet contains an unsupported input key.');if(['assets','finance','staff','services'].includes(p[0])){if(p.length!==3||!/^\d+$/.test(p[1]))return undefined;if(Number(p[1])>=100)throw new Error('Use up to 100 rows in one local plan.');return getPath(DEFAULT_STATE,`${p[0]}.0.${p[2]}`);}return getPath(DEFAULT_STATE,path);};
  let count=0;
  for(const row of worksheet.getElementsByTagNameNS(ns,'Row')){
    let index=0;const values={};for(const c of row.getElementsByTagNameNS(ns,'Cell')){index=Number(c.getAttributeNS(ns,'Index'))||index+1;values[index]=c.getElementsByTagNameNS(ns,'Data')[0]?.textContent??'';}
    const path=values[7];if(!path||!/^([a-zA-Z]+)(\.[a-zA-Z0-9]+)*$/.test(path))continue;
    const prototype=prototypeFor(path);if(prototype===undefined)continue;
    let value=values[3]??'';
    if(typeof prototype==='number'||prototype===null){if(value===''&&prototype===null)value=null;else{value=Number(value);if(!Number.isFinite(value))throw new Error(`Enter a numeric value for ${path}.`);}}
    else if(typeof prototype==='boolean'){if(!['0','1','false','true'].includes(value.toLowerCase()))throw new Error(`Use 1 or 0 for ${path}.`);value=value==='1'||value.toLowerCase()==='true';}
    putPath(draft,path,value);count++;
  }
  if(count<20)throw new Error('The Inputs sheet is missing the expected calculator settings.');
  for(const key of ['assets','finance','staff','services'])draft[key].forEach((v,i)=>{v.id??=`${key}-${i+1}`;v.label??=DEFAULT_STATE[key][i]?.label??`${key} ${i+1}`;});
  const check=validateState(draft);if(!check.valid)throw new Error(check.errors.map(e=>`${e.field}: ${e.message}`).join('\n'));
  return normaliseState(draft);
}
