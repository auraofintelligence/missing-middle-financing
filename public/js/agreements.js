import { calculate, validateState } from './model.js?v=2.0.1';

const count = (key, label, help, group, value = 0, max = 100000) => ({ key, label, help, group, type: 'number', min: 0, max, step: 1, default: value });
const choice = (key, label, help, group, options, value) => ({ key, label, help, group, type: 'select', options, default: value });
const hours = (key, label, value) => ({ key, label, help: 'Your estimate of paid handling and review time for one item. Update it after measuring a completed example.', group: 'Handling time', type: 'number', min: 0, max: 10000, step: 0.25, default: value, unit: 'hours per item' });

export const INSTRUMENT_IDS = Object.freeze(['member-capital', 'fixed-markup-loan', 'fixed-rate-loan', 'patient-loan', 'revenue-cap', 'surplus-share', 'capital-unit', 'lease-purchase', 'capital-grant', 'recoverable-grant', 'sponsorship', 'prepaid-services', 'first-loss', 'guarantee', 'working-capital', 'endowment', 'public-loan', 'public-private-subscription']);

export const AGREEMENT_FIELDS = Object.freeze([
  { ...count('nodeCount', 'Physical nodes', 'Sites that need their own host agreement, installation checks and handover.', 'Programme', 1, 30000), min: 1 },
  { ...count('cooperativeCount', 'Local co-operatives', 'Separate member-governed organisations in this plan. One organisation may operate several nodes.', 'Programme', 1, 30000), min: 1 },
  choice('capitalScope', 'Finance agreements', 'Local applies the capital counts to each co-operative. Pooled applies them once to a shared financing programme.', 'Programme', [{value:'local',label:'Each co-operative'}, {value:'pooled',label:'Shared programme'}], 'local'),
  choice('serviceScope', 'Service agreements', 'Local applies service counts to each node. Pooled applies them once across the programme.', 'Programme', [{value:'local',label:'Each node'}, {value:'pooled',label:'Shared programme'}], 'local'),
  choice('ownership', 'Ownership route', 'Choose direct ownership by the co-operative or an equipment lease followed by an agreed purchase.', 'Programme', [{value:'cooperative',label:'Co-operative owns the asset'}, {value:'lease-transfer',label:'Lease and agreed purchase'}], 'cooperative'),
  choice('rtoPath', 'Training delivery', 'Choose the provider arrangement for training and assessment. Each option has its own evidence and approval work.', 'Training', [{value:'none',label:'No accredited training in this plan'}, {value:'partner',label:'Partner with a TAFE or RTO'}, {value:'own-rto',label:'Prepare for own RTO registration'}], 'partner'),
  count('memberInvestors', 'Member capital subscriptions', 'Subscriptions per co-operative. A person can also buy a service under a separate agreement.', 'Capital'),
  count('lenders', 'Senior lenders', 'Fixed-rate or fixed-total-charge loan agreements in the selected capital scope.', 'Capital'),
  count('patientLenders', 'Patient lenders', 'Interest-free or delayed-repayment loan agreements in the selected capital scope.', 'Capital'),
  count('publicLoans', 'Public loans', 'Government or public-finance loan agreements in the selected capital scope.', 'Capital'),
  count('workingCapitalFacilities', 'Working-capital facilities', 'Separate facilities for agreed temporary cash timing gaps.', 'Capital'),
  count('revenueInvestors', 'Capped revenue agreements', 'Agreements paying a defined share of revenue up to an agreed limit.', 'Capital'),
  count('surplusInvestors', 'Capped surplus agreements', 'Agreements paying a defined share of available cash up to an agreed limit.', 'Capital'),
  count('ccuInvestors', 'Capital unit subscriptions', 'Subscriptions for co-operative capital units in the selected capital scope.', 'Capital'),
  count('leaseProviders', 'Equipment leases', 'Lease agreements in the selected capital scope.', 'Capital'),
  count('guarantors', 'Guarantees', 'Separate guarantee agreements with a defined amount, duration and claim conditions.', 'Capital'),
  count('firstLossProviders', 'First-loss contributions', 'Separately committed loss-cover arrangements in the selected capital scope.', 'Capital'),
  count('endowmentContributors', 'Endowment contributions', 'Contribution agreements to a separately governed investment fund.', 'Capital'),
  { key: 'securedFinance', label: 'Security over assets', help: 'Includes a planned security record and eventual release for each selected loan. Actual registrable interests and registrations need legal assessment.', group: 'Capital', type: 'boolean', default: true },
  count('grantApplications', 'Grant applications', 'Applications in the selected capital scope, including ones that may not receive an award.', 'Grants'),
  count('grantAwards', 'Capital grant agreements', 'Assumed awards in the selected capital scope. Enter only confirmed awards in a committed funding plan.', 'Grants'),
  count('recoverableGrants', 'Recoverable grants', 'Agreements with their own trigger for repayment.', 'Grants'),
  count('anchors', 'Customer access contracts', 'Institutional or business contracts in the selected service scope.', 'Services'),
  count('sponsors', 'Sponsorship agreements', 'Sponsors purchasing defined recognition or a community programme in the selected service scope.', 'Services'),
  count('dataServiceProviders', 'Data service providers', 'External processing or system-service arrangements needing agreed data responsibilities.', 'Services'),
  { key: 'heatReuse', label: 'Useful heat partnership', help: 'Includes a host heat-use agreement at each node. The agreement can provide heat free as a community benefit.', group: 'Services', type: 'boolean', default: true },
  count('rtoPartners', 'TAFE or RTO partners', 'Provider agreements in the selected service scope. An umbrella agreement can support several cohorts.', 'Training'),
  count('trainingCohorts', 'Training cohorts each year', 'Annual cohorts in the selected service scope. Cohort schedules and learner records continue over the reporting years.', 'Training'),
  count('learnersPerCohort', 'Learners per cohort', 'Enrolments planned for each cohort. Repeat learners can have more than one enrolment.', 'Training'),
  count('fundedTrainingAwards', 'Training funding contracts', 'Provider funding agreements in the selected service scope, subject to programme and learner eligibility.', 'Training'),
  count('staffPerNode', 'Paid staff per node', 'Initial employment agreements and induction records. Later recruitment can be added when planned.', 'People'),
  count('cHourParticipantsPerNode', 'C-hour participants per node', 'Initial voluntary participant records. Contribution hours are recorded separately from pay and capital.', 'People'),
  count('cHourChecksPerYear', 'Contribution checks per participant each year', 'Verification events, such as a monthly contribution log. One check can cover several elapsed hours.', 'People'),
  count('procurementPackagesPerNode', 'Supplier packages per node', 'Separate supply or installation contracts, such as equipment, electrical work, network and lab fit-out.', 'Installation', 4, 1000),
  count('milestonesPerPackage', 'Payment milestones per package', 'Accepted milestones recorded before the associated payment decision.', 'Installation', 4, 1000),
  count('completionSignoffsPerNode', 'Completion sign-offs per node', 'Technical acceptance items agreed for the site, such as electrical, cooling, access and backup operation.', 'Installation', 4, 1000),
  count('changeOrdersPerNode', 'Contract changes per node', 'Additional changes requiring a documented scope, price and approval.', 'Installation'),
  { ...count('reportingYears', 'Reporting years', 'Years used for annual accounts, funder reports and training or contribution records. Eventual finance closeout is shown separately.', 'Reporting', 5, 40), min: 1 },
  { ...count('reportsPerYear', 'Funder reports each year', 'Reporting events for each loan, grant, sponsor or training-funding agreement. Four represents quarterly reporting.', 'Reporting', 4, 52), min: 1 },
  { key: 'adminHourlyRate', label: 'Cost of handling one hour', help: 'Use your staffing calculator’s full employment cost or a professional provider quote. Zero leaves this as a time estimate.', group: 'Handling time', type: 'number', min: 0, max: 10000, step: 0.01, default: 0, unit: 'AUD per hour' },
  hours('hoursPerAgreement', 'Prepare and review an agreement', 4),
  hours('hoursPerCertificate', 'Check a certificate or handover', 1),
  hours('hoursPerDecision', 'Record and authorise a decision', 0.75),
  hours('hoursPerReport', 'Prepare and review a report', 2),
  { ...hours('hoursPerParticipantRecord', 'Check a participant or learner record', 0.25), step: 0.05 }
]);

export const AGREEMENT_DEFAULTS = Object.freeze({ ...Object.fromEntries(AGREEMENT_FIELDS.map(f => [f.key, f.default])), instruments: Object.freeze(['member-capital']) });

const FINANCIAL_INSTRUMENTS = Object.freeze({
  fixedMarkup: ['fixed-markup-loan', 'lenders'],
  fixedRate: ['fixed-rate-loan', 'lenders'],
  zeroInterest: ['patient-loan', 'patientLenders'],
  publicLoan: ['public-loan', 'publicLoans'],
  revenueCap: ['revenue-cap', 'revenueInvestors'],
  surplusCap: ['surplus-share', 'surplusInvestors'],
  lease: ['lease-purchase', 'leaseProviders'],
  ccu: ['capital-unit', 'ccuInvestors']
});
const FINANCIAL_COUNT_FIELDS = Object.freeze([...new Set(Object.values(FINANCIAL_INSTRUMENTS).map(([, key]) => key))]);
const FINANCIAL_INSTRUMENT_IDS = Object.freeze([...Object.values(FINANCIAL_INSTRUMENTS).map(([id]) => id), 'member-capital', 'capital-grant', 'sponsorship']);
export const AGREEMENT_SYNC_FIELDS = Object.freeze([
  'nodeCount', 'cooperativeCount', 'memberInvestors', 'grantAwards', 'sponsors',
  ...FINANCIAL_COUNT_FIELDS, 'staffPerNode', 'cHourParticipantsPerNode', 'heatReuse',
  'rtoPath', 'rtoPartners', 'trainingCohorts', 'learnersPerCohort', 'fundedTrainingAwards', 'instruments'
]);

/** Replaces financial-derived inputs. Independent workload choices remain editable and unchanged. */
export function syncAgreementsFromModel(model, current = AGREEMENT_DEFAULTS) {
  const validation = validateState(model);
  const previous = validateAgreements(current);
  const errors = [...validation.errors.map(error => error.message || String(error)), ...previous.errors];
  const invalid = messages => ({ valid: false, errors: messages, config: null, changes: [], sourceKey: null, notes: [], managedFields: [...AGREEMENT_SYNC_FIELDS] });
  if (errors.length) return invalid(errors);

  const result = calculate(model), m = result.state, confirmed = m.forecast.useConfirmedOnly;
  const config = { ...previous.config };
  const capitalFactor = confirmed ? m.capital.confirmedPct / 100 : 1;
  const memberCapital = m.capital.memberEquity * capitalFactor;
  const grantCapital = m.capital.publicGrant * capitalFactor;
  const activeFinance = m.finance.filter(finance => finance.principal > 0 && (!confirmed || finance.confirmed));
  const sponsorRows = m.services.filter(service => service.id === 'sponsorship');
  const sponsorCount = Math.ceil(sponsorRows.reduce((total, service) => total + (confirmed ? Math.min(service.units, service.confirmedUnits) : service.units), 0));
  const trainingPlaces = Math.ceil(confirmed && !result.training.eligible ? m.training.confirmedFeePlaces : m.training.places);
  const accreditedPlaces = m.training.route === 'nonAccredited' ? 0 : trainingPlaces;
  const instruments = new Set(previous.config.instruments.filter(id => !FINANCIAL_INSTRUMENT_IDS.includes(id)));

  for (const key of FINANCIAL_COUNT_FIELDS) config[key] = 0;
  for (const finance of activeFinance) {
    const [id, key] = FINANCIAL_INSTRUMENTS[finance.type];
    instruments.add(id);
    config[key]++;
  }
  config.nodeCount = m.nodes;
  config.cooperativeCount = Math.min(previous.config.cooperativeCount, m.nodes);
  config.memberInvestors = memberCapital > 0 ? 1 : 0;
  config.grantAwards = grantCapital > 0 ? 1 : 0;
  config.sponsors = sponsorCount;
  if (config.memberInvestors) instruments.add('member-capital');
  if (config.grantAwards) instruments.add('capital-grant');
  if (config.sponsors) instruments.add('sponsorship');
  config.staffPerNode = Math.ceil(m.staff.reduce((total, role) => total + (role.hoursPerWeek > 0 && role.weeksPerYear > 0 ? role.people : 0), 0));
  config.cHourParticipantsPerNode = Math.ceil(m.participation.people);
  config.heatReuse = result.heat.usefulKwh > 0;
  config.rtoPath = m.training.route === 'partner' ? 'partner' : m.training.route === 'nonAccredited' ? 'none' : 'own-rto';
  config.rtoPartners = accreditedPlaces > 0 && config.rtoPath === 'partner' ? 1 : 0;
  config.trainingCohorts = accreditedPlaces > 0 ? 1 : 0;
  config.learnersPerCohort = accreditedPlaces;
  config.fundedTrainingAwards = accreditedPlaces > 0 && result.training.activatedFunding > 0 ? 1 : 0;
  config.instruments = INSTRUMENT_IDS.filter(id => instruments.has(id));

  const checked = validateAgreements(config);
  if (!checked.valid) return invalid(checked.errors);
  const sourceKey = JSON.stringify({
    version: 1,
    confirmed,
    nodes: m.nodes,
    memberCapital,
    grantCapital,
    finance: activeFinance.map(({ id, type, principal }) => ({ id, type, principal })),
    sponsors: sponsorRows.map(({ id, units, confirmedUnits }) => ({ id, units: confirmed ? Math.min(units, confirmedUnits) : units })),
    staff: m.staff.map(({ id, people, hoursPerWeek, weeksPerYear }) => ({ id, people, hoursPerWeek, weeksPerYear })),
    participants: m.participation.people,
    usefulHeatKwh: result.heat.usefulKwh,
    training: { route: m.training.route, provider: m.training.provider, qualification: m.training.qualification, places: trainingPlaces, activatedFunding: result.training.activatedFunding }
  });
  const changes = AGREEMENT_SYNC_FIELDS.filter(key => JSON.stringify(previous.config[key]) !== JSON.stringify(checked.config[key])).map(key => ({
    field: key,
    label: AGREEMENT_FIELDS.find(field => field.key === key)?.label || 'Selected financing instruments',
    before: Array.isArray(previous.config[key]) ? [...previous.config[key]] : previous.config[key],
    after: Array.isArray(checked.config[key]) ? [...checked.config[key]] : checked.config[key]
  }));
  const notes = [
    `The copy uses ${confirmed ? 'confirmed capital, finance and sponsorship quantities' : 'planned capital, finance and sponsorship quantities'}. Roster, voluntary participation and useful heat remain delivery-planning inputs.`,
    'Each active finance row starts as one agreement or capital-unit subscription. The two senior-loan types share the total senior-lender count.',
    'Positive aggregate member capital starts as one provisional subscription and positive aggregate grant capital as one provisional grant. Enter the actual parties and awards after applying this copy.',
    'Accredited training places start as one annual planning cohort with one partner where the route uses a partner. Replace that grouping with the actual cohort and provider arrangements. A training funding contract starts at one only when funded receipts are activated.',
    'This copy replaces its listed financial-derived inputs, including earlier manual edits to those inputs. Independent instruments, scopes, applications, supplier packages, reporting and handling estimates are retained.'
  ];
  if (confirmed && m.capital.confirmedPct > 0 && m.capital.confirmedPct < 100) notes.push('The financial plan applies one confirmation percentage to aggregate non-loan capital. Verify which actual member and grant commitments support the provisional counts.');
  if (m.training.route === 'ownRegistered') notes.push('The own-RTO pathway groups existing registration and own-provider work together. Review which preparation tasks have already been completed.');
  return { valid: true, errors: [], config: checked.config, changes, sourceKey, notes, managedFields: [...AGREEMENT_SYNC_FIELDS] };
}

const LEGAL = {
  coop: ['LEG-01'], finance: ['LEG-02','LEG-03'], security: ['LEG-04'],
  grant: ['LEG-14','LEG-35'], training: ['LEG-15','LEG-16','LEG-17'], funded: ['LEG-18','LEG-19'],
  employment: ['LEG-10','LEG-11','LEG-12','LEG-13'], safety: ['LEG-22','LEG-23'], cyber: ['LEG-24','LEG-25','LEG-26']
};
const has = (c, ...ids) => ids.some(id => c.instruments.includes(id));
const sum = xs => xs.reduce((a, b) => a + b, 0);
const round = n => Math.round((n + Number.EPSILON) * 100) / 100;

export function validateAgreements(input = {}) {
  const config = { ...AGREEMENT_DEFAULTS, ...input };
  const errors = [];
  for (const f of AGREEMENT_FIELDS) {
    const v = config[f.key];
    if (f.type === 'number') {
      const n = typeof v === 'string' && v.trim() !== '' ? Number(v) : v;
      if (typeof n !== 'number' || !Number.isFinite(n) || n < f.min || n > f.max || (f.step === 1 && !Number.isInteger(n))) errors.push(`${f.label}: enter ${f.step === 1 ? 'a whole number' : 'a number'} from ${f.min} to ${f.max}.`);
      else config[f.key] = n;
    } else if (f.type === 'boolean' && typeof v !== 'boolean') errors.push(`${f.label}: choose on or off.`);
    else if (f.type === 'select' && !f.options.some(o => o.value === v)) errors.push(`${f.label}: choose one of the listed options.`);
  }
  if (!Array.isArray(config.instruments) || config.instruments.some(x => !INSTRUMENT_IDS.includes(x))) errors.push('Choose financing instruments from the catalogue.');
  else config.instruments = [...new Set(config.instruments)];
  return { valid: errors.length === 0, errors, config };
}

export function calculateAgreements(input = {}) {
  const validated = validateAgreements(input);
  const c = validated.config;
  if (!validated.valid) return { ...validated, totals: null, breakdown: [], tasks: [], warnings: [], assumptions: [] };
  const capital = c.capitalScope === 'local' ? c.cooperativeCount : 1;
  const services = c.serviceScope === 'local' ? c.nodeCount : 1;
  const capitalLabel = c.capitalScope === 'local' ? 'per co-operative' : 'across the programme';
  const serviceLabel = c.serviceScope === 'local' ? 'per node' : 'across the programme';
  const senior = has(c,'fixed-markup-loan','fixed-rate-loan') ? c.lenders * capital : 0;
  const patient = has(c,'patient-loan') ? c.patientLenders * capital : 0;
  const publicLoans = has(c,'public-loan') ? c.publicLoans * capital : 0;
  const working = has(c,'working-capital') ? c.workingCapitalFacilities * capital : 0;
  const loans = senior + patient + publicLoans + working;
  const grants = has(c,'capital-grant','public-private-subscription') ? c.grantAwards * capital : 0;
  const recoverable = has(c,'recoverable-grant') ? c.recoverableGrants * capital : 0;
  const revenue = has(c,'revenue-cap') ? c.revenueInvestors * capital : 0;
  const surplus = has(c,'surplus-share') ? c.surplusInvestors * capital : 0;
  const ccu = has(c,'capital-unit') ? c.ccuInvestors * capital : 0;
  const leases = has(c,'lease-purchase') || c.ownership === 'lease-transfer' ? c.leaseProviders * capital : 0;
  const sponsors = has(c,'sponsorship') ? c.sponsors * services : 0;
  const anchors = c.anchors * services;
  const partners = c.rtoPath === 'partner' ? c.rtoPartners * services : 0;
  const cohorts = c.rtoPath !== 'none' ? c.trainingCohorts * services * c.reportingYears : 0;
  const trainingAwards = c.rtoPath !== 'none' ? c.fundedTrainingAwards * services : 0;
  const learners = cohorts * c.learnersPerCohort;
  const procure = c.nodeCount * c.procurementPackagesPerNode;
  const milestones = procure * c.milestonesPerPackage;
  const staff = c.staffPerNode * c.nodeCount;
  const volunteers = c.cHourParticipantsPerNode * c.nodeCount;
  const funded = loans + grants + recoverable + revenue + surplus + leases + trainingAwards;
  const rules = { agreement:c.hoursPerAgreement, certificate:c.hoursPerCertificate, decision:c.hoursPerDecision, report:c.hoursPerReport, record:c.hoursPerParticipantRecord };
  const rows = [];
  function add(id,label,n,category,scope,basis,trigger,sourceIds=[],phase='setup') {
    if (!n) return;
    rows.push({ id,label,count:n,category,unit:category === 'report' ? 'reporting events' : category === 'decision' ? 'decisions' : category === 'record' ? 'records' : category === 'certificate' ? 'certificates or sign-offs' : 'documents',scope,basis,trigger,sourceIds,phase,hoursPerItem:rules[category],hours:round(n*rules[category]),cost:round(n*rules[category]*c.adminHourlyRate) });
  }
  add('constitution','Co-operative rules and formation pack',c.cooperativeCount,'agreement','per co-operative',`${c.cooperativeCount} co-operatives × 1 pack`,'Each legal co-operative has its own adopted rules, purposes and member arrangements.',LEGAL.coop);
  add('host','Site and host agreement',c.nodeCount,'agreement','per physical node',`${c.nodeCount} nodes × 1 agreement`,'Agree access, services, ownership boundaries and host responsibilities.',LEGAL.safety);
  add('member-record','Member capital subscription record',has(c,'member-capital','public-private-subscription')?c.memberInvestors*c.cooperativeCount:0,'record','per member subscription',`${c.memberInvestors} subscriptions × ${c.cooperativeCount} co-operatives`,'Record the subscription, member rights and money received.',LEGAL.coop);
  add('senior-loan','Senior loan agreement',senior,'agreement',capitalLabel,`${c.lenders} lenders × ${capital} financing scopes`,'Fixed-rate and fixed-total-charge loans use the same lender count; selecting both does not duplicate it.',LEGAL.finance);
  add('patient-loan','Patient loan agreement',patient,'agreement',capitalLabel,`${c.patientLenders} lenders × ${capital} financing scopes`,'State principal, grace period, payment dates and any conditions.',LEGAL.finance);
  add('public-loan','Public loan agreement',publicLoans,'agreement',capitalLabel,`${c.publicLoans} loans × ${capital} financing scopes`,'Attach the actual programme or proposed facility terms and approval evidence.',['LEG-03','FUND-01','FUND-02','FUND-08']);
  add('working-capital','Working-capital facility',working,'agreement',capitalLabel,`${c.workingCapitalFacilities} facilities × ${capital} financing scopes`,'State draw conditions, limit, price, expiry and repayment source.',LEGAL.finance);
  add('security','Security and priority record',c.securedFinance?loans:0,'agreement','per selected loan',`${loans} loan agreements × ${c.securedFinance?1:0} security records`,'Review collateral, registration, priority and restrictions under each agreement.',LEGAL.security);
  add('grant-application','Grant application',c.grantApplications*capital,'agreement',capitalLabel,`${c.grantApplications} applications × ${capital} financing scopes`,'Each application has an eligible purpose, applicant and evidence package.',LEGAL.grant);
  add('capital-grant','Capital grant agreement',grants,'agreement',capitalLabel,`${c.grantAwards} awards × ${capital} financing scopes`,'Identify eligible costs, restrictions, milestones, reporting and recovery terms.',LEGAL.grant);
  add('recoverable-grant','Recoverable grant agreement',recoverable,'agreement',capitalLabel,`${c.recoverableGrants} agreements × ${capital} financing scopes`,'Define the repayment trigger and treatment of an unsuccessful project.',LEGAL.grant);
  add('revenue-cap','Capped revenue participation',revenue,'agreement',capitalLabel,`${c.revenueInvestors} agreements × ${capital} financing scopes`,'Specify eligible receipts, payment cap, maturity and settlement.',LEGAL.finance);
  add('surplus-cap','Capped cash-surplus participation',surplus,'agreement',capitalLabel,`${c.surplusInvestors} agreements × ${capital} financing scopes`,'Specify the cash calculation, reserves, payment priority, cap and exit.',LEGAL.finance);
  add('ccu-terms','Capital unit terms and approval pack',ccu?capital:0,'agreement',capitalLabel,`${ccu?capital:0} issuing scopes × 1 pack`,'Prepare the unit rights, offer route, approval and lawful redemption arrangements.',LEGAL.coop);
  add('ccu-subscription','Capital unit subscription record',ccu,'record','per unit investor',`${c.ccuInvestors} subscriptions × ${capital} financing scopes`,'Record the subscriber, units, rights and capital received.',LEGAL.coop);
  add('lease','Equipment lease and purchase terms',leases,'agreement',capitalLabel,`${c.leaseProviders} leases × ${capital} financing scopes`,'Agree title, payments, maintenance, insurance and final purchase price.',['LEG-03','LEG-04']);
  add('guarantee','Guarantee agreement',has(c,'guarantee')?c.guarantors*capital:0,'agreement',capitalLabel,`${c.guarantors} guarantees × ${capital} financing scopes`,'Record maximum exposure, call conditions, term and release.',LEGAL.finance);
  add('first-loss','Funded first-loss agreement',has(c,'first-loss')?c.firstLossProviders*capital:0,'agreement',capitalLabel,`${c.firstLossProviders} providers × ${capital} financing scopes`,'Record committed cash, covered losses, use and replenishment.',LEGAL.finance);
  add('endowment','Endowment contribution and governance pack',has(c,'endowment')?c.endowmentContributors:0,'agreement','across the programme',`${c.endowmentContributors} contributor agreements`,'Specify beneficiaries, investment powers, spending rule and ownership.',['LEG-05','LEG-06']);
  add('public-private','Public private subscription framework',has(c,'public-private-subscription')?capital:0,'agreement',capitalLabel,`${capital} financing scopes × 1 framework`,'Connect public support, finite private finance and member capital through explicit rights.',['LEG-01','LEG-03','FUND-08']);
  add('intercreditor','Funder priority and coordination pack',funded>capital?capital:0,'agreement',capitalLabel,`${funded>capital?capital:0} financing scopes with multiple funding arrangements`,'Plan a review of payment priority, shared security, cross-default and information rights.',['LEG-03','LEG-04']);
  add('customer','Customer access contract',anchors,'agreement',serviceLabel,`${c.anchors} contracts × ${services} service scopes`,'Specify access, capacity, service levels, price, prepayment and refunds.',['LEG-43']);
  add('sponsor','Sponsorship agreement',sponsors,'agreement',serviceLabel,`${c.sponsors} sponsors × ${services} service scopes`,'Specify the funded programme, recognition, payment dates and reporting.',['LEG-05','LEG-06']);
  add('data-provider','Data and system-service agreement',c.dataServiceProviders*services,'agreement',serviceLabel,`${c.dataServiceProviders} providers × ${services} service scopes`,'Allocate access, retention, security, incident response and exit responsibilities.',LEGAL.cyber);
  add('heat','Useful heat agreement',c.heatReuse?c.nodeCount:0,'agreement','per physical node',`${c.nodeCount} nodes × ${c.heatReuse?1:0} heat-use agreements`,'Agree connection, safety, maintenance and use. The agreed price can be zero.',LEGAL.safety);
  add('rto-partner','TAFE or RTO partnership agreement',partners,'agreement',serviceLabel,`${c.rtoPartners} providers × ${services} service scopes`,'Record the responsible RTO, scope, delivery, assessment, learner protection and payments.',LEGAL.training);
  add('rto-registration','RTO registration application pack',c.rtoPath==='own-rto'?c.cooperativeCount:0,'agreement','per applicant entity',`${c.cooperativeCount} applicants × ${c.rtoPath==='own-rto'?1:0} application pack`,'Plan registration evidence, scope, staffing, assessment, financial viability and ongoing compliance.',LEGAL.training);
  add('cohort-schedule','Training cohort delivery schedule',cohorts,'agreement','per cohort over reporting years',`${c.trainingCohorts} cohorts × ${services} service scopes × ${c.reportingYears} years`,'Agree venues, trainers, assessment, XR or AI support and learner requirements.',LEGAL.training,'operations');
  add('training-funding','Funded training provider agreement',trainingAwards,'agreement',serviceLabel,`${c.fundedTrainingAwards} funding contracts × ${services} service scopes`,'Confirm provider, learner and course eligibility and the co-operative’s contracted share.',LEGAL.funded);
  add('learner-record','Learner enrolment and evidence record',learners,'record','per enrolment over reporting years',`${cohorts} cohort schedules × ${c.learnersPerCohort} learners`,'Track consent, eligibility, attendance, assessment and issued outcomes through the responsible RTO.',LEGAL.training.concat(LEGAL.funded),'operations');
  add('employment','Employment agreement',staff,'agreement','initial staff per node',`${c.staffPerNode} staff × ${c.nodeCount} nodes`,'Confirm duties, award classification, ordinary hours, pay, loadings and employment conditions.',LEGAL.employment);
  add('induction','Staff and participant induction record',staff+volunteers,'record','initial people per node',`(${c.staffPerNode} staff + ${c.cHourParticipantsPerNode} participants) × ${c.nodeCount} nodes`,'Record the person’s role, supervision, training and site access.',LEGAL.safety);
  add('c-hour-check','C-hour contribution verification',volunteers*c.cHourChecksPerYear*c.reportingYears,'record','per participant check',`${volunteers} participants × ${c.cHourChecksPerYear} checks × ${c.reportingYears} years`,'Verify elapsed voluntary contribution and agreed acknowledgement.',['LEG-10','LEG-44'],'operations');
  add('procurement','Supply and installation contract',procure,'agreement','per supplier package per node',`${c.nodeCount} nodes × ${c.procurementPackagesPerNode} packages`,'Specify scope, price, licences, insurance, warranties and acceptance criteria.',LEGAL.safety);
  add('milestone','Milestone certificate',milestones,'certificate','per supplier payment milestone',`${procure} packages × ${c.milestonesPerPackage} milestones`,'Verify the agreed work and evidence before a payment decision.',LEGAL.safety,'installation');
  add('completion','Technical completion sign-off',c.nodeCount*c.completionSignoffsPerNode,'certificate','per physical node',`${c.nodeCount} nodes × ${c.completionSignoffsPerNode} sign-offs`,'Record acceptance by the responsible qualified reviewer for the particular installation.',LEGAL.safety,'installation');
  add('safety-handover','Site safety and operating handover',c.nodeCount,'certificate','per physical node',`${c.nodeCount} nodes × 1 handover`,'Record operating instructions, protected access, responsibilities and emergency arrangements.',LEGAL.safety,'installation');
  add('cyber-acceptance','Cyber and data acceptance review',c.nodeCount,'certificate','per physical node',`${c.nodeCount} nodes × 1 review`,'Check the agreed security configuration, access, backup, recovery and data boundaries.',LEGAL.cyber,'installation');
  add('change-order','Documented contract change',c.nodeCount*c.changeOrdersPerNode,'agreement','per physical node',`${c.nodeCount} nodes × ${c.changeOrdersPerNode} changes`,'Record scope, price, dates, approval and affected funding conditions.',LEGAL.safety,'installation');
  add('budget-decision','Initial budget and capital authority decision',c.cooperativeCount,'decision','per co-operative',`${c.cooperativeCount} co-operatives × 1 decision`,'Approve the budget, decision limits, bank authorities and reporting.',LEGAL.coop);
  add('funding-decision','Acceptance of a funding instrument',funded+(ccu?capital:0),'decision','per funding arrangement',`${funded} funding agreements + ${ccu?capital:0} capital-unit issues`,'Check powers, interests, funding conditions and the effect on member ownership.',['LEG-01','LEG-03']);
  add('release-decision','Milestone payment authorisation',milestones,'decision','per payment milestone',`${milestones} accepted milestones × 1 payment decision`,'Authorise the payment against the certificate and available restricted or unrestricted funds.',LEGAL.coop,'installation');
  add('change-decision','Approval of a contract change',c.nodeCount*c.changeOrdersPerNode,'decision','per contract change',`${c.nodeCount} nodes × ${c.changeOrdersPerNode} changes`,'Confirm the cost, funding, timing and approval limits before committing.',LEGAL.coop,'installation');
  add('annual-accounts','Annual co-operative accounts and member reporting',c.cooperativeCount*c.reportingYears,'report','per co-operative each year',`${c.cooperativeCount} co-operatives × ${c.reportingYears} years`,'Prepare the accounts and reports applicable to the entity’s size, rules and obligations.',LEGAL.coop,'operations');
  add('funder-report','Loan and grant reporting event',(loans+grants+recoverable)*c.reportsPerYear*c.reportingYears,'report','per finance agreement over reporting years',`${loans+grants+recoverable} agreements × ${c.reportsPerYear} reports × ${c.reportingYears} years`,'Report cash, covenants, expenditure and delivery required by each agreement.',LEGAL.finance.concat(LEGAL.grant),'operations');
  add('programme-report','Sponsor and funded-training report',(sponsors+trainingAwards)*c.reportsPerYear*c.reportingYears,'report','per programme agreement over reporting years',`${sponsors+trainingAwards} agreements × ${c.reportsPerYear} reports × ${c.reportingYears} years`,'Verify access, eligible delivery and payments against the particular programme.',LEGAL.funded,'operations');
  add('finance-closeout','Finance settlement and claim closeout',loans+recoverable+revenue+surplus+leases+(ccu?capital:0),'agreement','eventual finance exit',`${loans+recoverable+revenue+surplus+leases+(ccu?capital:0)} financing claims or capital-unit issues`,'Reconcile the agreed final payment, capital treatment, title and remaining obligations.',['LEG-01','LEG-03','LEG-04'],'closeout');
  add('security-release','Release of security record',c.securedFinance?loans:0,'certificate','eventual secured finance exit',`${loans} loan agreements × ${c.securedFinance?1:0} release records`,'Obtain the agreed discharge and end or amend the applicable registrations.',LEGAL.security,'closeout');
  const warnings = [];
  const unused = [['lenders',['fixed-markup-loan','fixed-rate-loan']],['patientLenders',['patient-loan']],['publicLoans',['public-loan']],['grantAwards',['capital-grant','public-private-subscription']],['recoverableGrants',['recoverable-grant']],['sponsors',['sponsorship']],['ccuInvestors',['capital-unit']],['guarantors',['guarantee']],['firstLossProviders',['first-loss']],['endowmentContributors',['endowment']],['revenueInvestors',['revenue-cap']],['surplusInvestors',['surplus-share']],['workingCapitalFacilities',['working-capital']]];
  for (const [key,ids] of unused) if (c[key] && !has(c,...ids)) warnings.push(`${AGREEMENT_FIELDS.find(f=>f.key===key).label} has a count entered. Select its instrument to include those agreements.`);
  if (c.ownership === 'lease-transfer' && !c.leaseProviders) warnings.push('Add the number of lease agreements for the selected lease and purchase route.');
  if (c.rtoPath === 'partner' && cohorts && !partners) warnings.push('Add the TAFE or RTO partner agreements for the planned cohorts.');
  if (c.rtoPath === 'none' && (c.trainingCohorts || c.fundedTrainingAwards)) warnings.push('Choose a training delivery arrangement to include the entered cohorts and funded places.');
  if (c.capitalScope === 'pooled' && c.cooperativeCount > 1) warnings.push('The pooled agreement count assumes a common financing vehicle or umbrella arrangement. Each local co-operative still needs its own authority and site obligations.');
  if (!c.adminHourlyRate) warnings.push('Handling time is calculated. Add a full employment cost or provider hourly quote to price that time.');
  const categories = Object.fromEntries(['agreement','certificate','decision','report','record'].map(category=>[category,sum(rows.filter(r=>r.category===category).map(r=>r.count))]));
  const totals = { documents:categories.agreement, certificates:categories.certificate, decisions:categories.decision, recurringReports:categories.report, participantRecords:categories.record, allItems:sum(rows.map(r=>r.count)), templates:rows.length, hours:round(sum(rows.map(r=>r.hours))), cost:round(sum(rows.map(r=>r.cost))), setupHours:round(sum(rows.filter(r=>r.phase==='setup').map(r=>r.hours))), installationHours:round(sum(rows.filter(r=>r.phase==='installation').map(r=>r.hours))), operatingHours:round(sum(rows.filter(r=>r.phase==='operations').map(r=>r.hours))), closeoutHours:round(sum(rows.filter(r=>r.phase==='closeout').map(r=>r.hours))) };
  const tasks = buildTasks(c, rows);
  return {valid:true,errors:[],config:c,totals,breakdown:rows,tasks,warnings,assumptions:[
    'Counts estimate records and review work for this chosen arrangement. Actual obligations depend on the parties, site, instrument and governing law.',
    'Local capital counts apply to each co-operative. Pooled capital counts apply once across the financing programme. Physical site acceptance remains local.',
    `Recurring records cover ${c.reportingYears} years. Eventual finance settlement and security release are a separate closure estimate and may occur later.`,
    'The handling-hour inputs are editable estimates. A shared template saves drafting effort but each agreement still needs its own facts, review and signatures.',
    'Administration cost is a separate planning estimate. Add it to the financial model only after identifying the part already covered by staff or professional-service budgets.',
    'Participant records count enrolments or verification events. They do not value C-hours as money or assume that every record represents a different person.'
  ]};
}

function buildTasks(c, rows) {
  const ids = new Set(rows.map(r=>r.id));
  const tasks=[];
  const add=(id,label,owner,dependsOn,evidence,legalQuestions,sourceIds,skills)=>tasks.push({id,label,owner,dependsOn,evidence,legalQuestions,sourceIds,skills,status:'to prepare'});
  add('scope','Confirm parties, places and ownership','Project lead and local co-operative',[],['Entity and role register','Site and ownership map','Chosen instrument list'],['Which entity owns, operates, employs, receives each payment and holds each obligation?','Which approvals follow the local rules and the actual instrument?'],LEGAL.coop,['entity-mapping','jurisdiction-check','role-and-authority']);
  add('sources','Retrieve the governing sources','Legal research agent and qualified reviewer',['scope'],['Current legislation and provisions','Source URL and retrieval date','Applicability record'],['Which provisions apply to these parties and activities?','Are commencement dates, exemptions, regulator guidance and contract restrictions current?'],[...new Set(rows.flatMap(r=>r.sourceIds).filter(x=>x.startsWith('LEG-')))],['legal-retrieval','provision-check','source-provenance']);
  add('finance','Reconcile the money and instrument terms','Finance agent and authorised reviewers',['scope','sources'],['Versioned scenario','Payment and ownership schedules','Sources and uses','Cash floor and downside case'],['What payment, security, cap, redemption or repayment trigger does each instrument create?','Do grant restrictions and tax treatment match the recipient and actual agreement?'],['LEG-01','LEG-03','LEG-04','LEG-05'],['cash-flow-reconciliation','finite-return','capital-restrictions']);
  if(c.staffPerNode) add('workforce','Cost each job and record its conditions','People team and payroll reviewer',['scope','sources'],['Duties and classification','Current award rates','Hours, loadings, super and premium'],['Which award or agreement covers the actual duties?','Does the selected rate include every applicable entitlement?'],LEGAL.employment,['award-classification','payroll-calculation','employment-records']);
  if(c.rtoPath!=='none'&&(c.trainingCohorts||c.rtoPartners||c.rtoPath==='own-rto')) add('training','Agree the training provider responsibilities','Training lead and responsible RTO',['scope','sources','finance'],['Provider registration and scope','Third-party or partnership agreement','Trainer and assessment evidence','Learner eligibility and funding terms'],['Who is responsible for training, assessment, certification, records and learner protection?','Which provider and learner conditions apply to each funded place?'],LEGAL.training.concat(LEGAL.funded),['rto-scope-check','training-contract','funding-eligibility','assessment-evidence']);
  add('contracts','Prepare the selected agreements','Instrument agents and authorised signatories',['finance'],['Draft populated with agreed facts','Source-linked issues and decisions','Version comparison','Approval and signature record'],['Do each party’s powers and signatory authority support the transaction?','Do drafting changes match the approved financial model and risk allocation?'],[...new Set(rows.filter(r=>r.category==='agreement').flatMap(r=>r.sourceIds))],['instrument-customisation','clause-consistency','approval-routing','signature-register']);
  add('installation','Verify installation and authorise milestones','Qualified installers, site reviewer and payment approver',['contracts'],['Supplier scope and licences','Dated milestone evidence','Technical sign-offs','Payment authorisation'],['Which technical and safety certificates are required for this actual work?','Who can certify completion and who can authorise release of the relevant funds?'],LEGAL.safety,['milestone-verification','technical-evidence','capital-release']);
  add('operations','Run the service and keep the records','Local operator and programme partners',['installation',...(tasks.some(t=>t.id==='training')?['training']:[])],['Access and service records','Security and recovery checks','Learner and contribution evidence','Cash and reserve records'],['Are employment, training, privacy, site and funding obligations being met?','Which events require escalation or a changed agreement?'],[...LEGAL.employment,...LEGAL.training,...LEGAL.cyber],['service-monitoring','cyber-evidence','learner-records','contribution-verification']);
  add('reporting','Review accounts, delivery and funder reports','Finance and programme reviewers',['operations'],['Reconciled cash and restrictions','Funder reports','Member reporting','Exceptions and corrective actions'],['What must each party receive, on which dates and against which evidence?','Are unresolved conditions affecting further payments or service commitments?'],['LEG-01','LEG-05','LEG-18'],['reporting-calendar','funding-acquittal','member-accountability']);
  if(ids.has('finance-closeout')) add('closeout','Complete finance and update ownership records','Authorised parties and legal reviewer',['reporting'],['Settlement calculation','Discharge or redemption evidence','Title and capital records','Security release confirmation'],['Have the agreed obligations been satisfied?','Which security, title, capital reserve or registration changes complete the exit?'],['LEG-01','LEG-03','LEG-04'],['settlement-calculation','security-release','ownership-handover']);
  return tasks;
}

export function buildAgentBrief(input = {}, result, options = {}) {
  const calculated = result || calculateAgreements(input);
  if (!calculated.valid) throw new TypeError(calculated.errors.join(' '));
  return {schemaVersion:1,project:'Installing the Missing Middle',title:'Instrument and delivery work package',createdAt:options.createdAt || new Date().toISOString(),scenarioName:options.scenarioName || 'Local plan',authority:'Preparation and evidence tasks. Signing, committing funds and legal approval remain with the authorised people.',config:calculated.config,totals:calculated.totals,inventory:calculated.breakdown,tasks:calculated.tasks,assumptions:calculated.assumptions,warnings:calculated.warnings,reviewRequirements:['Preserve the source URL, instrument title, jurisdiction, provision and retrieval date for each legal claim.','Mark missing facts and unresolved applicability questions explicitly.','Reconcile every proposed payment and capital change with the selected financial model.','Record the required human reviewer, their decision and the evidence before treating a task as complete.']};
}

export function briefToMarkdown(brief) {
  const lines=[`# ${brief.title}`,``, `Scenario: ${brief.scenarioName}`,``,brief.authority,'',`## Work estimate`,'',`${brief.totals.documents} documents, ${brief.totals.certificates} certificates or sign-offs, ${brief.totals.decisions} decisions, ${brief.totals.recurringReports} recurring reports and ${brief.totals.participantRecords} participant records.`,`${brief.totals.hours.toLocaleString('en-AU')} handling hours; A$${brief.totals.cost.toLocaleString('en-AU')} at the selected hourly cost.`,'','## Inventory','','| Item | Count | Basis | Hours |','|---|---:|---|---:|'];
  for(const r of brief.inventory) lines.push(`| ${r.label} | ${r.count} | ${r.basis} | ${r.hours} |`);
  lines.push('','## Agent work packages','');
  for(const t of brief.tasks){lines.push(`### ${t.label}`,'',`Owner: ${t.owner}`,`Depends on: ${t.dependsOn.join(', ')||'Project intake'}`,`Skills: ${t.skills.join(', ')}`,'','Evidence:');for(const e of t.evidence)lines.push(`- ${e}`);lines.push('','Questions for source retrieval and review:');for(const q of t.legalQuestions)lines.push(`- ${q}`);lines.push('',`Source IDs: ${t.sourceIds.join(', ')}`,'');}
  lines.push('## Counting assumptions','',...brief.assumptions.map(x=>`- ${x}`),'','## Review requirements','',...brief.reviewRequirements.map(x=>`- ${x}`));
  if(brief.warnings.length)lines.push('','## Inputs to complete','',...brief.warnings.map(x=>`- ${x}`));
  return lines.join('\n')+'\n';
}
