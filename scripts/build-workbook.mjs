import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {Workbook,SpreadsheetFile} from '@oai/artifact-tool';

const repo=path.resolve(process.argv[2]??process.cwd());
const outputDir=path.resolve(repo,'../outputs/missing-middle-financing');
const {makeWorkbookSpec,cloneState,calculate,cashBridge}=await import(pathToFileURL(path.join(repo,'public/js/model.js')));
const spec=makeWorkbookSpec(cloneState()),workbook=Workbook.create();
const index=address=>{const m=address.match(/^([A-Z]+)(\d+)$/);let col=0;for(const c of m[1])col=col*26+c.charCodeAt(0)-64;return {row:Number(m[2]),col};};
const letter=n=>{let text='';while(n){text=String.fromCharCode(65+(n-1)%26)+text;n=Math.floor((n-1)/26);}return text;};
const target=new Map();
await fs.mkdir(outputDir,{recursive:true});
for(const def of spec.sheets)target.set(def.name,workbook.worksheets.add(def.name));
for(const def of spec.sheets){
  const sheet=target.get(def.name),positions=def.cells.map(c=>({...c,...index(c.address)})),lastRow=Math.max(...positions.map(c=>c.row)),lastCol=Math.max(...positions.map(c=>c.col));
  const values=Array.from({length:lastRow},()=>Array(lastCol).fill(null));
  for(const c of positions)values[c.row-1][c.col-1]=c.value;
  sheet.getRange(`A1:${letter(lastCol)}${lastRow}`).values=values;
  sheet.showGridLines=false;
  const used=sheet.getRange(`B2:${letter(lastCol)}${lastRow}`);
  used.format.font.name='Arial';used.format.font.size=10;used.format.font.color='#18243B';used.format.rowHeight=22;used.format.verticalAlignment='center';
  for(const [col,width] of Object.entries(def.widths))sheet.getRange(`${col}1:${col}${lastRow}`).format.columnWidth=width;
  if(def.name!=='Summary')sheet.freezePanes.freezeRows(def.freezeRows);
  const rows=new Map();for(const c of positions){if(!rows.has(c.row))rows.set(c.row,[]);rows.get(c.row).push(c);}
  for(const cells of rows.values()){
    const formulas=cells.filter(c=>c.formula).sort((a,b)=>a.col-b.col);
    let group=[];
    const flush=()=>{if(!group.length)return;const range=sheet.getRange(`${group[0].address}:${group.at(-1).address}`);range.formulas=[group.map(c=>c.formula)];range.format.font.color=def.name==='Summary'?'#18243B':group.some(c=>c.formula.includes('!'))?'#16704A':'#18243B';group=[];};
    for(const c of formulas){if(group.length&&c.col!==group.at(-1).col+1)flush();group.push(c);}flush();
    for(const c of cells){
      const range=sheet.getRange(c.address);
      if(c.format)range.setNumberFormat(c.format);
      if(c.style==='title'){range.format.font.size=16;range.format.font.bold=true;range.format.rowHeight=30;}
      if(c.style==='header'){range.format.fill='#25364F';range.format.font.color='#FFFFFF';range.format.font.bold=true;}
      if(c.style==='total'){range.format.font.bold=true;range.format.borders={bottom:{style:'thin',color:'#B9C5D4'}};}
      if(c.style==='input'){range.format.fill='#EEF4FE';range.format.font.color='#2455B4';}
      if(c.style==='note'){range.format.font.color='#58697F';}
    }
  }
  sheet.getRange(`B5:${letter(lastCol)}5`).format.rowHeight=38;
  sheet.getRange(`B5:${letter(lastCol)}5`).format.wrapText=true;
  if(def.name==='Inputs'){
    sheet.getRange(`B6:B${lastRow}`).format.wrapText=true;sheet.getRange(`F6:F${lastRow}`).format.wrapText=true;sheet.getRange(`B6:G${lastRow}`).format.rowHeight=34;
    sheet.getRange(`G6:G${lastRow}`).format.font.size=9;
    for(const item of spec.inputMap){
      if(item.type==='boolean')sheet.getRange(item.address).dataValidation={rule:{type:'list',values:['0','1']}};
      if(item.path.endsWith('premiumPct'))sheet.dataValidations.add({range:item.address,rule:{type:'decimal',operator:'between',formula1:0,formula2:15}});
    }
  }
  if(def.name==='Summary'){
    sheet.tabColor='#25364F';sheet.getRange('E8:F34').format.wrapText=true;sheet.getRange('B5:F38').format.rowHeight=27;sheet.getRange('E8').format.fill='#25364F';
    sheet.getRange('C21').conditionalFormats.add('cellIs',{operator:'greaterThan',formula:0,format:{fill:'#FFF0D9',font:{color:'#8C4C10',bold:true}}});
    sheet.getRange('C23').conditionalFormats.add('beginsWith',{text:'Enter ',format:{fill:'#FFF0D9',font:{color:'#8C4C10',bold:true}}});
    sheet.getRange('C26').conditionalFormats.add('cellIs',{operator:'greaterThan',formula:0,format:{fill:'#FFF0D9',font:{color:'#8C4C10',bold:true}}});
  }
  if(def.name==='Cash flow')sheet.getRange(`D49:AQ49`).conditionalFormats.add('cellIs',{operator:'lessThan',formula:0,format:{fill:'#FFF0D9',font:{color:'#8C4C10'}}});
}

const close=(a,b,label)=>{if(typeof a!=='number'||Math.abs(a-b)>Math.max(.02,Math.abs(b)*1e-8))throw new Error(`${label}: workbook ${a}; engine ${b}`);};
const equal=(a,b,label)=>{if(a!==b)throw new Error(`${label}: workbook ${a}; expected ${b}`);};
workbook.recalculate();
const baseSummary=target.get('Summary');
for(const [cell,key]of [['C10','initialFunding'],['C13','initialGap'],['C14','openingCash'],['C16','annualRevenue'],['C17','annualStaffCost'],['C24','lowestCash'],['C26','additionalCapital'],['C28','year3NetCash'],['C29','lastCash'],['C30','lastReserve']])close(baseSummary.getRange(cell).values[0][0],spec.result.summary[key],`Default ${key}`);
equal(baseSummary.getRange('C23').values[0][0],'Enter payroll evidence','Default paid roster status');

const sample=cloneState();sample.capital.memberEquity=1200000;sample.capital.publicGrant=2100000;sample.finance[0].principal=3900000;sample.services[0].units=2000;sample.services[0].unitPrice=20;sample.services[1].units=150;sample.services[1].unitPrice=200;sample.services[2].units=8;sample.services[2].unitPrice=90000;sample.staff.forEach((p,i)=>{p.awardRate=30+i*5;p.premiumPct=10;p.award='Verification sample';p.classification='Calculation test';p.verified=true;});sample.training.places=100;sample.training.subsidyPerPlace=2000;sample.training.providerSharePct=35;sample.training.costPerPlace=200;for(const k of ['fundingConfirmed','providerEligible','learnersEligible','courseEligible','agreementSigned'])sample.training[k]=true;
const setInputs=state=>{for(const item of spec.inputMap){const value=item.path.split('.').reduce((v,k)=>v?.[k],state);target.get('Inputs').getRange(item.address).values=[[typeof value==='boolean'?(value?1:0):value??null]];}workbook.recalculate();};
setInputs(sample);const expected=calculate(sample);
for(let y=1;y<=15;y++)for(const key of ['revenue','operatingCosts','financeCharge','depreciation','tax','workingCapitalChange','financePayments','renewalDeposit','renewalShortfall','cash','reserve'])close(target.get('Cash flow').getRange(`${letter(y+3)}${spec.cashRows[key]}`).values[0][0],expected.years[y-1][key],`Sample year ${y} ${key}`);
sample.forecast.useConfirmedOnly=true;sample.capital.confirmedPct=50;sample.finance[0].confirmed=true;sample.services[0].confirmedUnits=100;sample.services[0].contractYears=2;sample.training.confirmedFeePlaces=12;sample.training.studentFee=100;sample.training.feeContractYears=2;setInputs(sample);const confirmed=calculate(sample);
for(let y=1;y<=15;y++)for(const key of ['revenue','trainingRevenue','tax','financePayments','cash'])close(target.get('Cash flow').getRange(`${letter(y+3)}${spec.cashRows[key]}`).values[0][0],confirmed.years[y-1][key],`Signed commitments year ${y} ${key}`);
for(const terms of [{type:'lease',ratePct:5,termYears:5,graceYears:1,residual:500000},{type:'zeroInterest',termYears:12,graceYears:2,residual:0},{type:'revenueCap',principal:100000,termYears:10,graceYears:0,revenueSharePct:5,returnCapPct:130},{type:'surplusCap',principal:100000,termYears:10,graceYears:0,revenueSharePct:20,returnCapPct:130}]){
  const variant=structuredClone(sample);variant.forecast.useConfirmedOnly=false;variant.services[0].unitPrice=200;Object.assign(variant.finance[0],terms);setInputs(variant);const expectedVariant=calculate(variant);
  for(let y=1;y<=15;y++)for(const key of ['financeCharge','tax','financePayments','cash'])close(target.get('Cash flow').getRange(`${letter(y+3)}${spec.cashRows[key]}`).values[0][0],expectedVariant.years[y-1][key],`${terms.type} year ${y} ${key}`);
}
const zeroWeeks=cloneState();zeroWeeks.capital.memberEquity=100000000;zeroWeeks.staff.forEach(p=>{p.weeksPerYear=0;p.leaveWeeks=0;});setInputs(zeroWeeks);
equal(baseSummary.getRange('C23').values[0][0],'Enter paid operating hours','Zero-week paid roster status');
close(baseSummary.getRange('C17').values[0][0],0,'Zero-week payroll');
const inactiveRows=cloneState();inactiveRows.staff[0]={...inactiveRows.staff[0],awardRate:30,award:'Verification sample',classification:'Calculation test',verified:true};inactiveRows.staff[1].people=0;inactiveRows.staff[2].weeksPerYear=0;inactiveRows.staff[2].leaveWeeks=0;setInputs(inactiveRows);
equal(baseSummary.getRange('C23').values[0][0],'Costed','Active role with inactive rows');
equal(target.get('People').getRange('N7').values[0][0],'Inactive','Zero-person role');equal(target.get('People').getRange('N8').values[0][0],'Inactive','Zero-week role');
close(baseSummary.getRange('C17').values[0][0],calculate(inactiveRows).staffing.total,'Mixed active and inactive payroll');
for(const horizon of [1,2]){
  const shorter=cloneState();shorter.forecast.years=horizon;setInputs(shorter);const expectedShorter=calculate(shorter);
  equal(baseSummary.getRange('B28').values[0][0],`Year ${horizon} cash added or used`,`Year ${horizon} summary label`);
  close(baseSummary.getRange('C28').values[0][0],expectedShorter.summary.year3NetCash,`Year ${horizon} summary cash`);
}
const replacement=cloneState();replacement.assets[0].renewalYears=3;replacement.forecast.renewalFundingPct=50;setInputs(replacement);const replacementYear=calculate(replacement).years[2],bridge=cashBridge(replacementYear);
close(target.get('Cash flow').getRange(`F${spec.cashRows.renewalShortfall}`).values[0][0],replacementYear.renewalShortfall,'Three-year replacement cash above reserve');
close(target.get('Cash flow').getRange(`F${spec.cashRows.netCash}`).values[0][0],bridge.total,'Three-year replacement cash bridge');
equal(bridge.reconciled,true,'Three-year replacement bridge reconciliation');
setInputs(spec.state);
const errors=await workbook.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:20},summary:'Financial workbook error check'});
await fs.writeFile(path.join(outputDir,'formula-check.json'),errors.ndjson);
if(!errors.ndjson.includes('Cell search matched 0 entries.'))throw new Error(`Workbook formula error scan: ${errors.ndjson}`);
const output=await SpreadsheetFile.exportXlsx(workbook);await output.save(path.join(outputDir,'Financing_Workbook.xlsx'));
await fs.mkdir(path.join(repo,'public/downloads'),{recursive:true});await fs.copyFile(path.join(outputDir,'Financing_Workbook.xlsx'),path.join(repo,'public/downloads/Financing_Workbook.xlsx'));
const previews=[['Summary','B2:F38'],['Inputs','B2:F18'],['People','B2:N13'],['Services','B2:I21'],['Finance','B2:H22'],['Renewal','B2:H30'],['Cash flow','B2:H30']];
for(const [sheetName,range]of previews.filter(([name])=>!process.argv.includes('--changed-previews')||['Summary','People'].includes(name))){
  const preview=await workbook.render({sheetName,range,scale:1.5,format:'png'});await fs.writeFile(path.join(outputDir,`${sheetName.replaceAll(' ','_')}.png`),new Uint8Array(await preview.arrayBuffer()));
}
const verification=JSON.stringify({defaultCashAndReserveChecked:true,nonzeroScenarioAll15YearsChecked:true,confirmedCommitmentTermsChecked:true,leaseGraceAndCappedBranchesChecked:true,zeroPaidWeeksAndInactiveRowsChecked:true,shortForecastLabelsChecked:true,replacementCashBridgeChecked:true,formulaErrorScan:errors.ndjson,generated:new Date().toISOString(),sheets:spec.sheets.map(s=>s.name)},null,2);
await fs.writeFile(path.join(outputDir,'verification.json'),verification);await fs.writeFile(path.join(repo,'docs/verification/workbook.json'),verification+'\n');
console.log(JSON.stringify({workbook:path.join(repo,'public/downloads/Financing_Workbook.xlsx'),previews:outputDir,sheets:spec.sheets.length,checks:'Default, non-zero scenario, all 15 forecast years, signed commitments, finance branches, zero/inactive roster, short-horizon labels, replacement cash bridge'}));
