import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'public' / 'data'
RAG = ROOT / 'docs' / 'legal-rag'
DATE = '2026-12-01'
DATA.mkdir(parents=True, exist_ok=True)
sources = []

def legal(n, title, topic, kind, jurisdiction, url, sections, summary, applies, implications, tasks, tags, effective=None, **extra):
    record = dict(id=f'LEG-{n:02d}', title=title, topic=topic, type=kind,
                  jurisdiction=jurisdiction, url=url, sections=sections,
                  summary=summary, appliesWhen=applies, modelImplications=implications,
                  agentTasks=tasks, tags=tags, effectiveDate=effective,
                  checkedAt=DATE, status='primary-source-checked', **extra)
    sources.append(record)

legal(1, 'Co-operatives National Law (Queensland)', 'Co-operative ownership and capital', 'law', 'Queensland',
      'https://www.legislation.qld.gov.au/view/whole/html/inforce/current/act-2020-cnl',
      ['ss 17–19: registration and co-operative types', 'ss 145–146: active membership', 'ss 345–354: co-operative capital units', 'ss 355–359: surplus and assets'],
      'The registered rules determine membership, share capital and permitted distributions. CCUs have their own issue, approval and redemption requirements; holding a CCU alone does not make its holder a member.',
      ['A Queensland co-operative owns, operates or finances a node.'],
      ['Choose distributing or non-distributing rules before promising member returns.', 'Record member shares, CCUs, debt and service subscriptions separately.', 'Model CCU redemption timing from approved issue terms.'],
      ['Map proposed member benefits to registered rules.', 'Prepare CCU terms, member resolution and Registrar submission where applicable.'],
      ['cooperative-governance', 'member-capital', 'capital-units'],
      authorityNote='Applied in Queensland by s 4 of the Co-operatives National Law Act 2020; use the Queensland applied law and local application provisions.')

legal(2, 'Co-operatives National Regulation (Queensland)', 'Co-operative financing definitions', 'regulation', 'Queensland',
      'https://www.legislation.qld.gov.au/view/whole/html/inforce/current/sl-2013-cnr',
      ['reg 1.3: prescribed documents excluded from debenture definition', 'Financial reporting and disclosure provisions relevant to the instrument'],
      'The regulation supplies prescribed exceptions and requirements alongside the National Law. Instrument classification depends on the actual terms and recipient, including any relevant prescribed exclusion.',
      ['A co-operative raises financial accommodation or issues securities.'],
      ['Do not infer an offer exemption merely from a fixed return or a community purpose.'],
      ['Classify the instrument and document the exact relied-on exclusion or disclosure route.'],
      ['capital-units', 'securities-offers', 'cooperative-governance'])

legal(3, 'Corporations Act 2001', 'Investment offers and financial services', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2004A00818/latest/text',
      ['Chapter 5C: managed investment schemes', 'Part 6D.2 and s 708: disclosure and exclusions', 's 761G: retail/wholesale classification', 's 911A: financial services licensing'],
      'The legal structure, investor category and activity determine disclosure, scheme and licensing obligations. A capped return changes economics but does not itself establish an offer or licensing exemption.',
      ['An offer, pooled investment or financial service falls within the Act; consider interactions with co-operative legislation.'],
      ['Keep proposed investments unavailable for subscription until the chosen lawful offer route and issuer authority are settled.'],
      ['Prepare an instrument-classification memo.', 'Identify retail/wholesale evidence, disclosure documents and any required licence or authorised service provider.'],
      ['securities-offers', 'capital-units', 'secured-loans'],
      versionNote='The source index showed a compilation transition at 30 November 2026. Resolve the latest operative compilation before relying on an offer provision.')

legal(4, 'Personal Property Securities Act 2009', 'Loan security and priority', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2009A00130/latest/text',
      ['s 12: security interests', 'ss 19–21: attachment, enforceability and perfection', 's 55: default priority rules'],
      'Security over equipment and other personal property requires a properly identified interest, enforceable documentation and the relevant perfection and priority steps.',
      ['A financier, equipment lessor or supplier takes a security interest.'],
      ['Model secured and unsecured tranches separately, including enforcement and priority terms.'],
      ['Search collateral and debtor details.', 'Prepare security agreement, registration, priority arrangements and release workflow.'],
      ['secured-loans', 'capital-control'], effective='2024-10-14', dateMeaning='Latest compilation commencement observed')

legal(5, 'Income Tax Assessment Act 1997 — income-tax exemption', 'Entity tax status', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2004A05138/latest/text',
      ['Division 50', 'ss 50-1, 50-5 and 50-47', 'ss 50-50 to 50-70 as applicable', 'Subdivision 50-B'],
      'Exemption depends on an eligible entity category and its conditions. Charitable, educational or scientific purposes require the relevant statutory tests and, where applicable, registration and endorsement.',
      ['An entity claims that its ordinary or statutory income is exempt.'],
      ['Set tax exemption only for an identified entity with a documented legal basis.', 'Keep taxable trading entities and exempt recipients distinct in the accounts.'],
      ['Test entity purpose, activities, governing rules, distributions and endorsement requirements.'],
      ['charity-tax', 'cooperative-governance'])

legal(6, 'ACNC — Not-for-profit requirement', 'Not-for-profit governance', 'regulator-guidance', 'Commonwealth',
      'https://www.acnc.gov.au/for-charities/start-charity/not-for-profit',
      ['Not-for-profit governing documents and operation'],
      'A not-for-profit may earn a surplus and pay reasonable operating costs, but applies its resources to its purposes rather than distributing private profits to members.',
      ['A charitable or other not-for-profit entity forms part of the ownership or service structure.'],
      ['Describe the actual beneficiary and purpose of each payment.', 'Member dividends and charitable funding need a structure consistent with each entity’s rules.'],
      ['Review purpose, non-distribution and winding-up clauses.', 'Document arm’s-length related-entity transactions.'],
      ['charity-tax', 'cooperative-governance'])

legal(7, 'ATO — Deductible gift recipient endorsement', 'Tax-deductible gifts', 'regulator-guidance', 'Commonwealth',
      'https://www.ato.gov.au/businesses-and-organisations/not-for-profit-organisations/getting-started/getting-endorsed-for-tax-concessions-or-as-a-dgr/is-my-organisation-eligible-for-dgr-endorsement',
      ['Income Tax Assessment Act 1997 Division 30', 'Applicable DGR category and endorsement conditions'],
      'DGR status comes from an eligible endorsed category or specific tax-law listing. Charity registration and income-tax exemption are separate questions from donor deductibility.',
      ['A donor is offered an income-tax deduction for a contribution.'],
      ['Show donation deductibility only for the identified endorsed recipient or fund and qualifying gift.', 'Sponsorship providing commercial benefits needs its own tax treatment.'],
      ['Verify ABN, endorsement scope, relevant category and receipt wording.'],
      ['charity-tax', 'philanthropy'],
      relatedUrls=['https://www.acnc.gov.au/tools/factsheets/deductible-gift-recipients-dgr-and-acnc'])

legal(8, 'Income Tax Assessment Act 1936 — co-operative companies', 'Co-operative tax treatment', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C1936A00027/latest/text',
      ['ss 117–120', 's 118: member business test', 's 120(1)(c): restricted government-loan provision'],
      'The tax definition of a co-operative company has its own conditions. Qualifying distributions can receive specific treatment; a registered co-operative is not automatically income-tax exempt.',
      ['A co-operative seeks treatment under Division 9 of Part III.'],
      ['Test member-business and distribution conditions before modelling deductions.', 'The government-loan principal deduction has a narrow commodity-supplier context; do not assume a compute-service co-operative qualifies.'],
      ['Prepare a tax-structure assessment and classify each member rebate, dividend and financing payment.'],
      ['charity-tax', 'member-capital', 'cooperative-governance'])

legal(9, 'Income Tax Rates Act 1986 — company rates', 'Tax-rate scenario', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2004A03348/latest/text',
      ['s 23: company tax rates', 'ss 23AA–23AB: base rate entity and passive income'],
      'Ordinary company rates are 25% for a qualifying base rate entity and otherwise 30%, subject to the Act’s special cases. The base-rate test includes turnover and passive-income conditions.',
      ['The operating or financing entity is taxed as a company.'],
      ['Use a selected tax rate only after classifying the entity.', 'Taxable income and cash surplus require separate calculations.'],
      ['Check aggregated turnover, passive income and any applicable special rate or exemption.'],
      ['charity-tax'], effective='2026-07-01', dateMeaning='Compilation commencement observed')

legal(10, 'Fair Work Act 2009', 'Employment floor and records', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2009A00028/latest/text',
      ['Part 2-2: National Employment Standards', 'ss 44–45 and 50: NES, awards and agreements', 's 323: payment', 'ss 535–536: records and payslips'],
      'Employment costs must reflect the applicable industrial instrument and minimum entitlements, with correct payment and employment records.',
      ['A node employs people within the national workplace-relations system.'],
      ['Apply the user’s 0–15% premium above the verified award base and separately cost applicable entitlements.', 'A model premium is a remuneration policy, not a legal cap.'],
      ['Identify employer, award or enterprise agreement, classification, employment type and roster.', 'Record rate source, effective date and payroll review.'],
      ['employment', 'award-pay', 'training-provider'], effective='2026-07-07', dateMeaning='Compilation commencement observed')

legal(11, 'Fair Work Ombudsman — Award classifications', 'Role and rate selection', 'regulator-guidance', 'Commonwealth',
      'https://www.fairwork.gov.au/employment-conditions/awards/award-classifications',
      ['Award coverage and classification guidance'],
      'Award selection and classification depend on the employer’s industry, the actual duties and relevant experience, qualifications and supervision.',
      ['A role or changed role is costed for employment.'],
      ['Leave a pay rate unverified until the actual role and industrial instrument are checked.'],
      ['Map duties to coverage and classification clauses, then fetch the current pay rate.'],
      ['employment', 'award-pay'])

legal(12, 'ATO — Payday Super and qualifying earnings', 'Superannuation cash timing', 'regulator-guidance', 'Commonwealth',
      'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/paying-super-on-payday/what-payments-are-qualifying-earnings',
      ['Payments from 1 July 2026', 'Qualifying earnings and eligible workers'],
      'From 1 July 2026, minimum super guarantee is 12% of qualifying earnings. Contributions generally must reach the fund within seven business days after payday, with specified exceptions.',
      ['Eligible employee or labour-based contractor payments are made from 1 July 2026.'],
      ['Budget super alongside payroll and check which pay components qualify.', 'An annual percentage alone does not demonstrate payment-timing compliance.'],
      ['Classify qualifying earnings and worker eligibility.', 'Set payroll, fund-receipt and exception controls.'],
      ['employment', 'award-pay'], effective='2026-07-01', dateMeaning='Payday Super commencement',
      relatedUrls=['https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super-resources/paying-super-for-your-employees'])

legal(13, 'Superannuation Guarantee (Administration) Act 1992', 'Superannuation statutory basis', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/Latest/C2017C00025',
      ['ss 10A and 12: qualifying earnings and employee definitions', 'ss 17A–18D: amounts, contributions and shortfalls', 'Part 3A: choice of fund', 's 79: records'],
      'The Act governs super guarantee amounts, eligible contributions, shortfalls and fund-choice duties under the post-July-2026 framework.',
      ['An employer has super guarantee obligations.'],
      ['Reconcile the simple payroll estimate to the statutory earnings and timing rules.'],
      ['Version-check the July-2026 framework and map payroll controls to applicable provisions.'],
      ['employment', 'award-pay'], effective='2026-07-01', dateMeaning='Compilation C2026C00272 commencement')

legal(14, 'ATO — Business assessable income', 'Grant and receipt tax treatment', 'regulator-guidance', 'Commonwealth',
      'https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/income-and-deductions-for-business/assessable-income/what-income-to-include',
      ['Government payments and grants', 'Income Tax Assessment Act 1997 ss 6-5 and 15-10, where applicable'],
      'Government grants and payments commonly form assessable business income, unless a specific treatment or exclusion applies. A funding label does not settle the tax outcome.',
      ['An operating entity receives grants, subsidies, sponsorship or other business receipts.'],
      ['Classify receipts individually for tax and financial reporting.', 'Loan principal, equity receipts and taxable income occupy different model lines.'],
      ['Record grant purpose, conditions, tax authority, GST treatment and receipt timing.'],
      ['charity-tax', 'grants'])

legal(15, 'National Vocational Education and Training Regulator Act 2011', 'RTO registration framework', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2011A00012/latest/text',
      ['Part 2: registration', 's 22: compliance with standards', 's 24: financial viability requirements', 'ss 185–186: standards and fit-and-proper requirements'],
      'Registration and ongoing compliance govern nationally recognised vocational education and training within ASQA’s jurisdiction.',
      ['ReadySETCo-op seeks RTO registration or provides services for an ASQA-regulated RTO.'],
      ['Cost registration, competent staff, assessment, evidence systems, assurance and financial viability.', 'Treat RTO registration and a government funding contract as separate approvals.'],
      ['Identify delivery scope, registration pathway and accountable officers.'],
      ['training-provider'], effective='2024-10-14', dateMeaning='Compilation commencement observed')

legal(16, '2025 Outcome Standards for NVR Registered Training Organisations', 'Training quality and competence', 'standard', 'Commonwealth',
      'https://www.legislation.gov.au/F2025L00354/latest/text',
      ['Quality Area 1: training and assessment', 'Quality Area 3: VET workforce', 'Quality Area 4: governance'],
      'The binding standards address training and assessment quality, learner support, workforce capability and governance. XR and AI learning support must fit the training product and evidence requirements.',
      ['An ASQA-regulated RTO delivers or oversees training.'],
      ['Budget competent trainers, assessment and supervision, including supported on-site learning.'],
      ['Map each proposed course and delivery method to the training product, assessment evidence and workforce capability.'],
      ['training-provider', 'workplace-safety'], effective='2025-07-01', dateMeaning='Instrument commencement')

legal(17, '2025 Compliance Standards and Fit and Proper Person Requirements', 'RTO contracts and accountability', 'standard', 'Commonwealth',
      'https://www.legislation.gov.au/F2025L00355/latest/text',
      ['s 15: annual declaration', 's 16: material changes', 's 17: third-party arrangements', 's 19: public liability insurance', 's 20: compliance with laws'],
      'An RTO’s third-party delivery must be governed by a written agreement and required regulator notifications. The RTO remains responsible for its regulated services.',
      ['A co-operative, workplace or partner provides covered services on an RTO’s behalf.'],
      ['Cost the delivery contract, audit cooperation, oversight, reporting and insurance.'],
      ['Define who enrols, trains, assesses, issues credentials, manages records and receives payments.', 'Prepare the agreement and notification calendar.'],
      ['training-provider', 'funded-training'], effective='2025-07-01', dateMeaning='Instrument commencement')

legal(18, 'Queensland Skills Assure Supplier contracting', 'Publicly funded training access', 'programme-guidance', 'Queensland',
      'https://dtet.qld.gov.au/training/providers/sas/contracting',
      ['2026 standard contracting process', 'SAS agreement and programme policies'],
      'Skills Assure Supplier contracting gives approved RTOs access to specified Queensland-funded training. The 2026 standard round is closed and assessment outcomes are expected in early 2027.',
      ['A provider seeks a Queensland subsidised-training agreement.'],
      ['Activate funded receipts only after the actual provider, course, learner and contract conditions are met.'],
      ['Check contracting status, authorised qualifications, allocation and claim evidence.'],
      ['training-provider', 'funded-training'], availability='closed-round')

legal(19, 'Queensland Fee-Free TAFE', 'Learner tuition support', 'programme-guidance', 'Queensland',
      'https://www.qld.gov.au/education/training/funded/feefree',
      ['2026 learner, course and place eligibility'],
      'The current Queensland offer uses TAFE Queensland and CQUniversity for eligible learners and available courses. Remaining 2026 places are limited; 2027 arrangements require confirmation.',
      ['A learner enrols in a funded place or a node partners with an authorised provider.'],
      ['Model only the node’s signed delivery or facility payment; learner tuition support is not automatically node revenue or wages.'],
      ['Confirm course, learner, intake availability and partner payment terms.'],
      ['funded-training', 'training-provider'], availability='confirm-window',
      relatedUrls=['https://tafeqld.edu.au/courses/apply-and-enrol/subsidised-training/fee-free-tafe'])

legal(20, 'Skilling Queenslanders for Work — Community Work Skills', 'Community training projects', 'programme-guidance', 'Queensland',
      'https://dtet.qld.gov.au/training/community-orgs/sqw/community-work-skills',
      ['Applicant and participant eligibility', 'SAS RTO delivery requirement', 'Project funding guidelines'],
      'Eligible community-led projects combine support and accredited training for disadvantaged job seekers and underutilised workers. The second 2026–27 funding round closed on 22 October 2026.',
      ['An eligible organisation leads a project with eligible participants and a qualified delivery partner.'],
      ['Use the awarded project budget and milestone timing; count supported training and wages only where the programme funds them.'],
      ['Verify applicant status, participant cohort, RTO partnership, project outputs and current round.'],
      ['funded-training', 'grants'], availability='closed-round',
      relatedUrls=['https://dtet.qld.gov.au/training/community-orgs/sqw'])

legal(21, 'Queensland Subsidised Training List', 'Funded qualification selection', 'programme-guidance', 'Queensland',
      'https://dtet.qld.gov.au/training/providers/funded/subsidised-training-list',
      ['Career Start', 'Career Boost', 'Restricted qualification arrangements'],
      'The list identifies funded qualifications and skill sets. Provider authorisation and programme conditions still govern delivery; restricted qualifications may need specific approval.',
      ['A training scenario assumes Queensland subsidy for a named qualification or skill set.'],
      ['Store the exact course code, current funding schedule and authorised provider.'],
      ['Match proposed deployment, cyber, safety or technical training to an eligible qualification and provider scope.'],
      ['funded-training', 'training-provider'], sourceUpdatedAt='2026-10-13')

legal(22, 'Work Health and Safety Act 2011 (Queensland)', 'Safe installation and operation', 'law', 'Queensland',
      'https://www.legislation.qld.gov.au/view/whole/html/inforce/current/act-2011-018',
      ['s 19: primary duty', 's 27: officer due diligence', 's 47: worker consultation', 'WHS Regulation 2011 s 39: information, training and instruction'],
      'Duty holders must manage work risks and provide suitable information, training and supervision. The duty extends across installation, batteries, cooling, maintenance and supported learning.',
      ['A node, contractor or training host conducts a business or undertaking.'],
      ['Cost induction, competent supervision, risk controls and ongoing maintenance.'],
      ['Assign overlapping duties, consult workers and document task-level training and controls.'],
      ['workplace-safety', 'training-provider'],
      relatedUrls=['https://www.legislation.qld.gov.au/view/whole/html/current/sl-2011-0240'])

legal(23, 'Electrical Safety Act 2002 (Queensland)', 'Electrical installation authority', 'law', 'Queensland',
      'https://www.legislation.qld.gov.au/view/whole/html/inforce/current/act-2002-042',
      ['s 55: electrical work licence', 's 56: electrical contractor licence', 's 57AA: appropriately licensed workers and supervision'],
      'Electrical work and contracting require the applicable licences, with defined exceptions and supervision conditions. XR support can assist learning within that licensed delivery structure.',
      ['Installation or maintenance includes electrical work, including relevant UPS and power systems.'],
      ['Use licensed supplier quotes and required testing and completion records.'],
      ['Verify work and contractor licences, scope, trainee authority, supervision and handover evidence.'],
      ['electrical-safety', 'workplace-safety'])

legal(24, 'Privacy Act 1988', 'Personal information and data services', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2004A03712/latest/text',
      ['Coverage and exemptions in Part II', 'Schedule 1: APPs 1, 3, 6, 8 and 11', 'Part IIIC: notifiable data breaches'],
      'Covered entities must govern collection, use, disclosure, security and qualifying breach notifications. Coverage depends on the entity and activities, including exceptions to small-business exemptions.',
      ['A node, member service, training programme or customer workload handles personal information.'],
      ['Budget privacy controls and assign controller/service-provider obligations in data contracts.'],
      ['Map data categories, entities, purposes, consent or other authority, retention, access and cross-border handling.'],
      ['privacy-cyber', 'training-provider'], effective='2026-06-04', dateMeaning='Compilation commencement observed')

legal(25, 'Security of Critical Infrastructure Act 2018', 'Critical data hosting obligations', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2018A00029/latest/text',
      ['s 12F: critical data storage or processing assets', 'Parts 2, 2A and 2B where applicable'],
      'Data-storage or processing obligations depend on the statutory asset, customer, data and knowledge tests and applicable rules. A rack’s size alone does not establish coverage.',
      ['Hosted services or customers bring an asset within the SOCI framework.'],
      ['Assess service-specific security, reporting and risk-management costs before contracting.'],
      ['Screen customers and workloads against statutory asset tests and applicable rules.'],
      ['privacy-cyber'],
      relatedUrls=['https://www.cisc.gov.au/information-for-your-industry/data-storage-and-processing/legislation-regulation-and-compliance/soci-act-2018'])

legal(26, 'ASD Essential Eight Maturity Model', 'Cyber operating baseline', 'regulator-guidance', 'Commonwealth',
      'https://www.cyber.gov.au/publication/essential-eight-maturity-model',
      ['Essential Eight mitigation strategies and maturity levels'],
      'The model provides a recognised cyber-control assessment framework. Its appropriate use depends on the environment and on customer, procurement or policy requirements.',
      ['A node establishes or contracts for a cyber-control baseline.'],
      ['Cost implementation, evidence, recovery testing and continuing assessment against the selected baseline.'],
      ['Select a justified target maturity and map gaps, owners and evidence.'],
      ['privacy-cyber'], sourceUpdatedAt='2023-11-27',
      authorityNote='Guidance; a particular obligation can arise through a contract, policy or separate law.')

legal(27, 'National Reconstruction Fund Corporation Act 2023', 'National investment authority', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2023A00012/latest',
      ['ss 63–70: investment and Australian-based requirements', 'ss 71–75: investment mandate', 's 76: guarantees'],
      'The Act authorises the NRFC’s investment functions within priority areas, Australian-based requirements and its mandate. Project finance depends on a separate investment decision.',
      ['A proposal seeks NRFC debt, equity or guarantee support.'],
      ['Treat public finance as a conditional funding route until an approved facility exists.'],
      ['Map legal borrower, constitutional basis, priority area, Australian nexus and requested instrument.'],
      ['public-finance', 'secured-loans'], effective='2023-10-17', dateMeaning='Compilation commencement observed')

legal(28, 'National Reconstruction Fund Corporation (Investment Mandate) Direction 2026', 'NRFC investment conditions', 'public-policy', 'Commonwealth',
      'https://www.legislation.gov.au/F2026L00416/asmade/downloads',
      ['ss 9–16: general investment directions', 's 17: General Portfolio', 's 18: Economic Resilience Program', 'ss 19–20: Net Zero and Forestry Growth funds'],
      'The 2026 mandate sets different portfolio objectives and conditions, including a zero-interest Economic Resilience Program. Portfolio return objectives are not quoted loan rates for an individual node.',
      ['NRFC evaluates an investment under the current mandate.'],
      ['Select the relevant portfolio and negotiate project-specific terms.'],
      ['Retrieve current mandate text and map the proposed investment to the relevant portfolio conditions.'],
      ['public-finance', 'secured-loans'], effective='2026-04-04', dateMeaning='Commencement following registration on 3 April 2026',
      authorityNote='Binding ministerial investment mandate; classified as public-policy to distinguish it from an applicant entitlement.')

legal(29, 'National Reconstruction Fund Corporation (Priority Areas) Declaration 2026', 'Eligible industrial capability', 'regulation', 'Commonwealth',
      'https://www.legislation.gov.au/F2026L00417/latest/text',
      ['s 5: manufacturing capabilities', 's 6(5): renewable and low-emissions technologies', 's 6(7): enabling capabilities', 's 6(8): critical industrial manufacturing'],
      'Priority areas include enabling capabilities such as AI and advanced information technology. The project must still satisfy the fund’s other investment conditions.',
      ['A project maps its activities to an NRFC priority area.'],
      ['Explain the capability, commercial use and eligible expenditure rather than relying on the word AI.'],
      ['Create a documented activity-to-priority mapping.'],
      ['public-finance'], effective='2026-04-04', dateMeaning='Instrument commencement')

legal(30, 'NRFC Investment Guidance', 'NRFC application fit', 'programme-guidance', 'Commonwealth',
      'https://www.nrf.gov.au/what-we-do/investment-guidance',
      ['Minimum investment requirements', 'Investment instruments and portfolio guidance'],
      'The NRFC considers debt, equity and guarantees, with Australian nexus, investment suitability and priority-area requirements. It does not provide grants.',
      ['A project seeks an investment discussion with NRFC.'],
      ['Prepare repayment capacity, demand evidence, governance, technology risk and co-investment information.'],
      ['Test minimum requirements before allocating application effort.'],
      ['public-finance', 'secured-loans'])

legal(31, 'NRFC Economic Resilience Program', 'Existing zero-interest loan route', 'programme-guidance', 'Commonwealth',
      'https://www.nrf.gov.au/what-we-do/investment-sub-funds/economic-resilience-program',
      ['Bank-administered loan guidance, June 2026', 'Direct NRFC channel and sector eligibility'],
      'ERP supports specified manufacturing and supply-chain resilience needs. Bank loans up to $5 million have a published six-month window from 20 April 2026; larger direct NRFC proposals use a separate route.',
      ['An eligible business has a qualifying resilience need and an available application channel.'],
      ['As at 1 December 2026, confirm availability: the stated bank window has elapsed.', 'Use zero interest only with confirmed approval; principal and applicable fees remain payable.'],
      ['Obtain written confirmation of channel, eligibility, window, permitted use and repayment terms.'],
      ['public-finance', 'secured-loans'], availability='confirm-window',
      relatedUrls=['https://www.nrf.gov.au/sites/default/files/documents/2026-06/bank-administered-loans-customer-guidance-june-2026.pdf', 'https://business.gov.au/grants-and-programs/economic-resilience-program'])

legal(32, 'Clean Energy Finance Corporation Act 2012', 'Clean-energy investment authority', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2012A00104/latest',
      ['s 58: investment function', 's 60: clean-energy technologies'],
      'CEFC investment powers concern eligible renewable-energy, energy-efficiency and low-emissions technologies within the Act and investment mandate.',
      ['A node seeks finance for an eligible clean-energy component or project.'],
      ['Identify a separate eligible energy scope, measured benefits and financing structure.'],
      ['Map technology and expenditure to the statutory investment scope.'],
      ['public-finance', 'energy', 'secured-loans'])

legal(33, 'CEFC — Finance and eligibility guidance', 'Energy-component finance', 'programme-guidance', 'Commonwealth',
      'https://www.cefc.com.au/about-us/faqs/',
      ['Investment eligibility', 'Co-finance and asset-finance channels'],
      'CEFC uses investment rather than grants, including finance through participating financiers. Eligibility and pricing depend on the clean-energy asset and credit decision.',
      ['A proposal includes qualifying energy efficiency, renewable energy or low-emissions investment.'],
      ['Seek terms for eligible power, cooling or heat-recovery components.', 'Useful waste heat may be provided freely; finance eligibility does not require assumed heat sales.'],
      ['Obtain an eligible-asset assessment, measured energy case and financier quote.'],
      ['public-finance', 'energy', 'secured-loans'])

legal(34, 'Public Governance, Performance and Accountability Act 2013', 'Commonwealth public-money authority', 'law', 'Commonwealth',
      'https://www.legislation.gov.au/C2013A00123/latest/text',
      ['ss 15–16: resource and risk duties', 's 23: arrangements and commitments', 's 71: ministerial spending approvals', 'ss 105B–105C: procurement and grant rules'],
      'Public spending requires lawful authority, proper resource use and accountable decisions. A government-backed facility needs an actual approved instrument and funding authority.',
      ['Commonwealth money supports a node through investment, grant, procurement or guarantee.'],
      ['Separate a policy proposal from an executed public funding commitment.'],
      ['Identify appropriations, decision-maker, authority, conditions and reporting obligations.'],
      ['public-finance', 'grants', 'capital-control'])

legal(35, 'Commonwealth Grants Rules and Principles 2024', 'Grant design and administration', 'public-policy', 'Commonwealth',
      'https://www.legislation.gov.au/F2024L00854/asmade',
      ['Grant administration requirements and principles'],
      'Commonwealth grant administration uses published objectives, assessment, accountable decisions and proportionate agreements and reporting under the applicable framework.',
      ['A Commonwealth grant opportunity and recipient agreement fund a node or programme.'],
      ['Model eligible costs, matching funds, milestones, evidence and possible recovery terms from the actual agreement.'],
      ['Translate the programme guidelines into an eligibility checklist and grant obligations register.'],
      ['public-finance', 'grants'], effective='2024-10-01', dateMeaning='Rules commencement')

legal(36, 'Commonwealth Procurement Rules — 17 November 2025', 'Public service purchasing', 'public-policy', 'Commonwealth',
      'https://www.legislation.gov.au/F2025L01263/asmade/downloads',
      ['Value for money', 'Accountability, transparency and applicable procurement processes'],
      'Commonwealth procurement follows value-for-money and procedural requirements. Compute capacity, training support or resilience services need a genuine procurement and service specification.',
      ['A Commonwealth customer purchases node services.'],
      ['Count revenue from a signed purchase or service contract with deliverable and payment terms.'],
      ['Map procurement route, specification, tender evidence, contract, acceptance and payment process.'],
      ['public-finance', 'service-contracts'], effective='2025-11-17', dateMeaning='Rules operative date')

legal(37, 'ANAO — NBN transition from construction to operation', 'NBN public-investment analogy', 'historical-evidence', 'Commonwealth',
      'https://www.anao.gov.au/work/performance-audit/national-broadband-network-transition-construction-to-operation-2024',
      ['Australian Government equity and loan financing history'],
      'NBN construction used substantial government equity and debt, including a $29.5 billion equity agreement and a later $19.5 billion government loan. This is an institutional funding precedent, not an existing community-compute entitlement.',
      ['A policy proposal compares public infrastructure financing approaches.'],
      ['A locally co-owned compute facility needs its own ownership, mandate, appropriation, risk allocation and agreements.'],
      ['Describe which financing features are proposed and which NBN ownership features differ.'],
      ['public-finance', 'national-policy'],
      relatedUrls=['https://www.nbnco.com.au/corporate-information/media-centre/media-statements/nbn-co-achieves-fy24-financial-operational-targets'])

legal(38, 'Queensland Procurement Policy 2026', 'Queensland public service purchasing', 'public-policy', 'Queensland',
      'https://www.forgov.qld.gov.au/__data/assets/pdf_file/0030/643197/qld-gov-procurement-policy-2026-accessible.pdf',
      ['Policy scope and procurement principles', 'Agency procurement and contract requirements'],
      'The policy governs covered Queensland Government procurement from 1 January 2026. Procurement Assurance Model incentives have a later commencement.',
      ['A covered Queensland Government buyer purchases node services or equipment.'],
      ['Confirm the actual buyer’s rules, procurement route and service specification.'],
      ['Prepare supplier eligibility, value-for-money evidence and contract-delivery controls.'],
      ['public-finance', 'service-contracts'], effective='2026-01-01', dateMeaning='Policy commencement; PAM incentives commence 1 January 2027')

legal(39, 'QRIDA Disaster Assistance Loans', 'Disaster recovery lending', 'programme-guidance', 'Queensland',
      'https://qrida.qld.gov.au/program/disaster-assistance-loans',
      ['Activated-disaster, applicant and use-of-funds criteria', 'Event-specific closing dates and interest rates'],
      'Concessional loans support eligible affected businesses and not-for-profits after activated disasters. Current maximums differ: small businesses up to $250,000 and not-for-profits up to $100,000.',
      ['The applicant suffered eligible loss in an activated event and area and applies within that event’s window.'],
      ['Use for eligible recovery expenditure; a proposed new rack is not automatically disaster recovery.', 'Enter the event-specific rate, security and repayment terms only after verification.'],
      ['Check event, location, loss evidence, eligibility, deadline and other insurance or assistance.'],
      ['public-finance', 'secured-loans', 'disaster-resilience'],
      relatedUrls=['https://qrida.qld.gov.au/interest-rate'])

legal(40, 'ATO — Research and Development Tax Incentive eligibility', 'Research tax offset', 'regulator-guidance', 'Commonwealth',
      'https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/incentives-and-concessions/research-and-development-tax-incentive/eligibility-for-the-r-d-tax-incentive',
      ['Income Tax Assessment Act 1997 Division 355', 's 355-35: R&D entity', 'Entity, activity, expenditure and registration tests'],
      'An eligible R&D entity may claim an offset for qualifying activities and expenditure under the incentive. Routine deployment, general learning and tax-exempt activities do not automatically meet these tests.',
      ['A taxable eligible entity conducts and documents qualifying R&D for itself.'],
      ['Keep the prospective offset separate from operating sales and committed upfront finance.'],
      ['Test claimant, experimental activities, eligible expenditure, ownership or benefit and registration deadlines.'],
      ['charity-tax', 'research', 'public-finance'], sourceUpdatedAt='2026-05-13')

legal(41, 'Queensland Business Growth Fund', 'Equipment grant prospect', 'programme-guidance', 'Queensland',
      'https://www.business.qld.gov.au/running-business/support-services/financial/grants/growth-fund',
      ['Round-specific business, equipment and co-contribution criteria'],
      'The latest published round offered $50,000–$75,000 excluding GST for eligible growth equipment with matching contribution conditions. Round 7 outcomes have been notified; it is not an open standing entitlement.',
      ['A business fits a future or confirmed current round’s growth, size and project tests.'],
      ['Keep prospective grant income at zero until a suitable round and signed award exist.'],
      ['Monitor the official schedule and test the exact entity and equipment against new guidelines.'],
      ['grants', 'public-finance'], availability='closed-round')

legal(42, 'Queensland Shared Security grants', 'Commercial precinct security', 'programme-guidance', 'Queensland',
      'https://www.business.qld.gov.au/running-business/support-services/financial/grants/secure-communities/shared-security',
      ['Applicant, shared-benefit and project criteria', 'Eligible costs, 50% co-contribution and milestones'],
      'Current grants offer $20,000–$200,000 excluding GST for qualifying shared security benefiting at least two eligible small businesses, with 50% co-contribution. Applications close 5 pm Queensland time on 29 January 2027.',
      ['An eligible commercial project meets all applicant, shared-benefit and cost rules.'],
      ['Community or member-only benefit is excluded where it is the project’s primary purpose; test the commercial precinct use case carefully.'],
      ['Confirm applicants, beneficiary businesses, eligible assets, cash match, approvals and deadline.'],
      ['grants', 'public-finance', 'physical-security'], availability='open', closingDate='2027-01-29T17:00:00+10:00')

legal(43, 'Australian Consumer Law', 'Subscriptions and service promises', 'law', 'Commonwealth and applying jurisdictions',
      'https://www.legislation.gov.au/C2004A00109/latest/text',
      ['Competition and Consumer Act 2010 Schedule 2', 'ss 18 and 29: misleading conduct and representations', 'ss 23–28: unfair contract terms', 'ss 60–62: service guarantees'],
      'Service descriptions, subscriptions and standard contracts must reflect applicable consumer and small-business protections. Promised capacity, uptime and refund rights need accurate contract terms.',
      ['A node sells services or subscriptions within the Australian Consumer Law’s scope.'],
      ['Model service obligations, credits, refunds and prepayments against the actual contract.'],
      ['Review offer wording, renewal, cancellation, service guarantees and unfair-term risks.'],
      ['service-contracts', 'consumer-protection'])

legal(44, 'Fair Work Ombudsman — Unpaid work', 'C-hour participation and training work', 'regulator-guidance', 'Commonwealth',
      'https://www.fairwork.gov.au/tools-and-resources/fact-sheets/unpaid-work/unpaid-work-unpaid-work',
      ['Employment relationship assessment', 'Fair Work Act 2009 s 12: vocational placement definition'],
      'Lawful volunteer and vocational-placement arrangements depend on their real circumstances. Employee work and required employee training attract the relevant pay and entitlements.',
      ['C-hour participation, volunteering, internships or deployment training involves productive work.'],
      ['Track community participation separately from employee hours and payroll.', 'A participation credit alone does not settle employment status or satisfy wage obligations.'],
      ['Document purpose, duties, control, mutual expectations, benefits and any course-placement requirement.'],
      ['employment', 'c-hour', 'funded-training'],
      relatedUrls=['https://www.fairwork.gov.au/starting-employment/unpaid-work'])

legal(45, 'ASQA — Accountability practice guide', 'RTO partnership execution', 'regulator-guidance', 'Commonwealth',
      'https://www.asqa.gov.au/for-providers/standards-for-RTOs/practice-guides/compliance-standards-for-rtos/accountability-practice-guide',
      ['Third-party written agreement', 'Notification and oversight', 'Outcome Standard 4.2 and Compliance Standard s 17'],
      'ASQA explains the written agreement, notification and monitoring evidence expected when an RTO uses a third party. The regulated provider remains accountable for the services.',
      ['A node delivers training, assessment, recruitment or other covered services for an RTO.'],
      ['Negotiate the node’s revenue share alongside its actual delivery costs and responsibilities.'],
      ['Prepare a responsibility matrix, evidence access, complaints process, audit cooperation and termination handover.'],
      ['training-provider', 'funded-training'])

funding = []
def option(n, name, kind, status, label, summary, can, questions, treatment, refs, url, **extra):
    funding.append(dict(id=f'FUND-{n:02d}', name=name, kind=kind, status=status,
                        statusLabel=label, summary=summary, canFund=can,
                        eligibilityQuestions=questions, modelTreatment=treatment,
                        sourceIds=refs, url=url, checkedAt=DATE,
                        defaultCommittedAmountAUD=0, **extra))

option(1, 'National Reconstruction Fund — general investment', 'debt-equity-guarantee', 'conditional', 'Existing investment institution; project approval required',
       'A potential national finance partner where the project builds an eligible Australian industrial or enabling capability and meets investment requirements.',
       ['Approved investment in eligible Australian capability', 'Debt, equity or a negotiated guarantee'],
       ['What eligible priority-area capability does this particular node provide?', 'Is the applicant an eligible Australian entity with a constitutionally supported investment?', 'What signed demand and cash flow support repayment or the investment case?', 'Which governance, security and co-investment terms are acceptable to members?'],
       'Enter only negotiated facility terms. General portfolio objectives are not a borrower interest-rate quote. Guarantees count only when formally granted and within their documented limits.',
       ['LEG-27', 'LEG-28', 'LEG-29', 'LEG-30'], 'https://www.nrf.gov.au/what-we-do/investment-guidance',
       suggestedInstruments=['eligibility memorandum', 'investment proposal', 'term sheet', 'loan or equity agreement', 'security and priority documents', 'milestone drawdown evidence'])

option(2, 'Clean Energy Finance Corporation — eligible energy components', 'concessional-or-commercial-finance', 'conditional', 'Existing finance; eligible technology and credit decision required',
       'Explore finance for qualifying renewable energy, efficient power and cooling, or heat-recovery investment within a node project.',
       ['Eligible energy and emissions-reduction assets', 'Finance through CEFC or participating financiers'],
       ['Which assets satisfy the clean-energy technology criteria?', 'What measured energy or emissions benefit supports the application?', 'Does a participating financier support this asset and borrower?', 'How are the eligible assets and cash flows separated from the broader rack project?'],
       'Finance the approved eligible asset scope at quoted terms. Heat reuse has zero sale revenue by default and can remain a free community benefit.',
       ['LEG-32', 'LEG-33'], 'https://www.cefc.com.au/about-us/faqs/',
       suggestedInstruments=['energy assessment', 'eligible-asset schedule', 'finance agreement', 'supplier contract', 'commissioning and performance evidence'])

option(3, 'Economic Resilience Program — zero-interest finance', 'zero-interest-loan', 'confirm-window', 'Narrow existing programme; current application channel must be confirmed',
       'A real zero-interest route for qualifying manufacturing and supply-chain resilience. A community compute project must establish the programme’s specific industrial purpose.',
       ['Permitted resilience expenditure of eligible businesses', 'Bank-administered loans up to $5 million or a separate direct NRFC channel for larger proposals'],
       ['Does the applicant meet current sector, disruption and permitted-use criteria?', 'Is the bank or direct channel accepting this application now?', 'What principal repayment schedule and fees apply?', 'Does the use of funds fit the programme rather than a generic new community facility?'],
       'The published bank window began 20 April 2026 for six months, so it has elapsed at this review date. The directory still describes the overall programme as open. Obtain written channel confirmation before modelling any commitment; zero interest does not remove principal or fees.',
       ['LEG-28', 'LEG-31'], 'https://www.nrf.gov.au/what-we-do/investment-sub-funds/economic-resilience-program',
       windowNote='Bank and direct channels differ. Published six-month bank window elapsed before 1 December 2026.',
       suggestedInstruments=['written eligibility and availability confirmation', 'loan application', 'credit assessment', 'facility agreement', 'permitted-use evidence', 'repayment and covenant register'])

option(4, 'Queensland Skills Assure Supplier funding', 'training-service-payments', 'closed-round', '2026 standard contracting round closed',
       'An approved RTO may receive programme payments for authorised training. ReadySETCo-op can pursue future supplier status or a properly scoped partnership with an existing supplier.',
       ['Eligible training under an approved funding contract', 'Node delivery or facility services purchased by an authorised provider'],
       ['Is the lead RTO registered for the qualification and an approved supplier?', 'Is the specific course and learner eligible under the programme?', 'Is an allocation and signed delivery/payment agreement in place?', 'What portion of each payment belongs to the node after partner costs and responsibilities?'],
       'Use confirmed places × claimable payment × the node’s contracted share, with the actual milestone/attendance/completion rules. Keep unapproved places and anticipated supplier status at zero committed revenue.',
       ['LEG-15', 'LEG-17', 'LEG-18', 'LEG-21', 'LEG-45'], 'https://dtet.qld.gov.au/training/providers/sas/contracting',
       windowNote='The department expects outcomes of the 2026 standard process in early 2027.',
       suggestedInstruments=['RTO partnership agreement', 'SAS funding agreement or relevant authorised scope', 'learner eligibility evidence', 'enrolment and training plan', 'assessment evidence', 'claim and acquittal records'])

option(5, 'Fee-Free TAFE partnership', 'learner-tuition-support', 'confirm-window', 'Limited 2026 places; confirm 2027 terms',
       'Eligible learners may obtain tuition support through TAFE Queensland or CQUniversity. A node can supply agreed facilities, workplace experience or delivery support under a separate contract.',
       ['Tuition in eligible available places', 'Contracted node services where agreed with the authorised provider'],
       ['Is the learner, course, provider and intake eligible and available?', 'What does the provider actually buy from the node?', 'Which costs remain with the learner, employer, RTO and node?', 'Are wages or support services separately funded?'],
       'Show tuition support as learner/provider funding. Book only a signed node service payment as node revenue; do not also count the full tuition subsidy.',
       ['LEG-17', 'LEG-19', 'LEG-45'], 'https://www.qld.gov.au/education/training/funded/feefree',
       suggestedInstruments=['provider services agreement', 'place confirmation', 'learner eligibility and enrolment records', 'placement or training-host agreement', 'service invoice and acceptance evidence'])

option(6, 'Skilling Queenslanders for Work — Community Work Skills', 'project-grant', 'closed-round', 'Second 2026–27 round closed 22 October 2026',
       'Community-led support and accredited training could fit the deployment and participation model when the applicant, learners, delivery partner and project outputs meet programme rules.',
       ['Approved learner support and training project costs', 'Specific staffing and delivery costs allowed by the grant'],
       ['Does the lead organisation meet the applicant rules?', 'Does the project serve an eligible participant cohort?', 'Is the accredited training delivered by an approved SAS RTO?', 'What is the next confirmed round and which costs will it fund?'],
       'Use only the awarded project budget, claim conditions and milestone dates. Programme-wide allocations are not a per-node grant.',
       ['LEG-20', 'LEG-21', 'LEG-44'], 'https://dtet.qld.gov.au/training/community-orgs/sqw/community-work-skills',
       suggestedInstruments=['partner memorandum and delivery agreement', 'grant application', 'grant agreement', 'participant eligibility record', 'support and training plans', 'milestone report', 'financial acquittal'])

option(7, 'Government service commissioning', 'contract-revenue', 'conditional', 'Available procurement pathway; requires an actual buyer and contract',
       'Public buyers could purchase defined compute, research, training support, resilience readiness or digital services when these satisfy their needs and procurement rules.',
       ['Specified deliverables or service capacity', 'Availability or resilience services if actually procured'],
       ['Which agency has the need, budget and authority?', 'What service level, acceptance evidence and term will it purchase?', 'Which procurement process applies?', 'What audit, privacy, security, ownership and termination conditions apply?'],
       'Count signed contracted payments in the committed case and keep proposals in the opportunity case. Politician support alone is not a purchase order, appropriation or guarantee.',
       ['LEG-34', 'LEG-36', 'LEG-38'], 'https://www.finance.gov.au/government/procurement/commonwealth-procurement-rules',
       suggestedInstruments=['service specification', 'procurement submission', 'contract', 'data and security schedules', 'acceptance certificates', 'service reports', 'invoices'])

option(8, 'Community compute public-investment facility — proposed national model', 'policy-proposal', 'policy-proposal', 'Proposed policy; no existing facility or approved allocation',
       'A national facility could combine public patient capital or guarantees with local co-operative shares, capped-return finance, grants and subscriptions, while members retain agreed local control.',
       ['Proposed local node assets and installation', 'Proposed initial working capital and public-benefit service capacity'],
       ['Who has authority to establish and capitalise the national facility?', 'Which public contribution is equity, loan, grant or guarantee?', 'Who owns each local asset and controls disposal, refinancing and member access?', 'What milestones release capital and who bears default, technology and operating risks?', 'How will public-benefit obligations and later replacements be funded?'],
       'Use the scenario calculator to test proposed rates, maturities and contribution mixes. Label every public amount as proposed until legislation, appropriation and executed instruments support it. NBN provides an equity/debt precedent; local co-operative ownership is a separate proposed design.',
       ['LEG-01', 'LEG-03', 'LEG-04', 'LEG-34', 'LEG-35', 'LEG-37'], 'https://www.anao.gov.au/work/performance-audit/national-broadband-network-transition-construction-to-operation-2024',
       proposedNotExisting=True,
       suggestedInstruments=['national policy and business case', 'funding authority and appropriation', 'facility governance documents', 'local co-operative rules', 'capital contribution agreements', 'loan or guarantee instruments', 'asset-control deed', 'milestone certificates', 'completion acceptance', 'public-benefit reporting'])

option(9, 'Research and Development Tax Incentive', 'tax-offset', 'conditional', 'Existing incentive; entity, activity and expenditure tests apply',
       'Experimental model and system development may warrant an eligibility assessment where a qualifying taxable entity conducts documented R&D.',
       ['Qualifying R&D expenditure through the tax-offset rules'],
       ['Is the claimant an eligible taxable R&D entity?', 'Do the activities satisfy the statutory R&D tests?', 'Is the work conducted for the claimant and properly documented?', 'Are registration, expenditure and timing requirements satisfied?'],
       'Model a separately timed, evidence-backed offset after eligibility review. Do not treat routine deployment or all community research hours as automatically qualifying, or count an anticipated refund as upfront capital.',
       ['LEG-40'], 'https://www.ato.gov.au/businesses-and-organisations/income-deductions-and-concessions/incentives-and-concessions/research-and-development-tax-incentive/eligibility-for-the-r-d-tax-incentive',
       suggestedInstruments=['R&D activity plan', 'experimental records', 'cost allocation records', 'registration', 'tax computation and return'])

option(10, 'QRIDA disaster recovery loan', 'concessional-loan', 'conditional', 'Activated event, affected applicant and deadline required',
       'A recovery tool for an existing eligible operation affected by a declared disaster. Each event has its own geography, rate and closing date.',
       ['Eligible repairs, replacement and restoration of normal operations'],
       ['Was the applicant affected in a currently activated event and area?', 'Is the applicant a small business or eligible not-for-profit?', 'What loss, insurance, security and repayment evidence is required?', 'Is the event-specific application window still open?'],
       'Use the applicable applicant cap and event rate after verification. The published caps are $250,000 for small businesses and $100,000 for not-for-profits; they are not a standing $6 million construction facility.',
       ['LEG-39'], 'https://qrida.qld.gov.au/program/disaster-assistance-loans',
       suggestedInstruments=['loss and eligibility evidence', 'insurance position', 'recovery budget', 'loan and security documents', 'restoration completion evidence'])

option(11, 'Queensland Business Growth Fund — future suitable round', 'equipment-grant', 'closed-round', 'Latest published Round 7 has concluded',
       'Monitor for a future equipment grant round where a mature eligible growth business and its equipment purchase meet the exact guidelines.',
       ['Equipment specified by the applicable round'],
       ['Is a new round open?', 'Does the applicant meet the business history, turnover and growth criteria?', 'Does the equipment qualify and is the required contribution available?', 'What purchase timing and milestone evidence are required?'],
       'Latest round parameters are context only: $50,000–$75,000 excluding GST and at least 50% co-investment. Keep prospective funding at zero until a new round and award are confirmed.',
       ['LEG-41'], 'https://www.business.qld.gov.au/running-business/support-services/financial/grants/growth-fund',
       suggestedInstruments=['eligibility assessment', 'equipment quotes', 'grant agreement', 'purchase evidence', 'milestone claims'])

option(12, 'Queensland Shared Security grants', 'matched-project-grant', 'open', 'Open until 5 pm Queensland time, 29 January 2027',
       'A possible physical-security contribution for a qualifying shared commercial precinct project that materially benefits at least two eligible small businesses.',
       ['Eligible shared surveillance, lighting, access control and other approved physical-security assets'],
       ['Do the applicant and at least two beneficiary businesses meet the small-business tests?', 'Is the project primarily a qualifying commercial security project?', 'Does it avoid the programme’s community/member-only and other exclusions?', 'Are the 50% contribution, quotes, permissions and delivery dates evidenced?'],
       'The current grant range is $20,000–$200,000 excluding GST, with 50% co-contribution. Allocate only the approved eligible security component, after award; community benefit alone does not establish eligibility.',
       ['LEG-42'], 'https://www.business.qld.gov.au/running-business/support-services/financial/grants/secure-communities/shared-security',
       closingDate='2027-01-29T17:00:00+10:00',
       suggestedInstruments=['beneficiary participation agreement', 'eligibility evidence', 'security scope and quotes', 'grant agreement', 'installation acceptance', 'milestone and acquittal evidence'])

award_sources = [
    dict(id='AWARD-01', title='Professional Employees Award 2020', code='MA000065',
         url='https://www.fairwork.gov.au/awards-and-agreements/awards/award-summary/ma000065-summary',
         type='award-guidance', sections=['Coverage and professional definitions', 'Classification and pay clauses in the current award'],
         note='Assess professional IT, engineering and scientific duties, qualifications or equivalent experience, industry coverage and exclusions.'),
    dict(id='AWARD-02', title='Educational Services (Post-Secondary Education) Award 2020', code='MA000075',
         url='https://awards.fairwork.gov.au/MA000075.html', type='modern-award',
         sections=['clause 4: coverage', 'Schedules A, B and C: classification structures'],
         note='A candidate for covered post-secondary VET, teaching and support roles; use the actual employer and duties.'),
    dict(id='AWARD-03', title='Clerks—Private Sector Award 2020', code='MA000002',
         url='https://awards.fairwork.gov.au/ma000002.html', type='modern-award',
         sections=['clause 4: coverage', 'clause 16: minimum rates', 'Schedule A: classifications'],
         note='A candidate for mainly clerical private-sector work; an applicable industry award can instead provide clerical classifications.'),
    dict(id='AWARD-04', title='Electrical, Electronic and Communications Contracting Award 2020', code='MA000025',
         url='https://awards.fairwork.gov.au/MA000025.html', type='modern-award',
         sections=['clause 4: coverage', 'clause 16: minimum rates and classifications', 'clause 18: allowances', 'clause 20: overtime and penalties'],
         note='Check the contracting industry and actual work. Electrical licensing is a separate requirement.'),
    dict(id='AWARD-05', title='Security Services Industry Award 2020', code='MA000016',
         url='https://awards.fairwork.gov.au/MA000016.html', type='modern-award',
         sections=['clause 4: coverage', 'Schedule A: classifications', 'clauses 15, 17, 19 and 20: rates, allowances, overtime and penalties'],
         note='A candidate for covered physical-security service work; a cyber role or any in-house guard is not automatically covered.'),
    dict(id='AWARD-06', title='Queensland payroll tax rates and grouping', code=None,
         url='https://qro.qld.gov.au/payroll-tax/calculate/rates-thresholds/', type='regulator-guidance',
         sections=['Rates and thresholds', 'Grouping'],
         note='Estimate from taxable wages and the relevant group, deductions and levies. Separate entities can be grouped.',
         relatedUrls=['https://qro.qld.gov.au/payroll-tax/grouping/overview/']),
    dict(id='AWARD-07', title='WorkCover Queensland — Insurance and premium', code=None,
         url='https://www.workcoverqld.com.au/insurance-and-premium', type='regulator-guidance',
         sections=['Employer cover and premiums'],
         note='Use the actual worker coverage and premium basis rather than treating insurance as part of the award wage.'),
]
for source in award_sources:
    source.update(checkedAt=DATE, jurisdiction='Queensland' if source['id'] in ['AWARD-06','AWARD-07'] else 'Commonwealth', rateVerified=False)

awards = dict(updatedAt=DATE, title='Paid work: verified award base plus 0–15%',
              policy=dict(base='The applicable award or enterprise-agreement classification for the actual work.',
                          premiumMinPct=0, premiumMaxPct=15,
                          premiumExplanation='The co-operative chooses a premium between 0% and 15% above the verified base rate. Required entitlements and any higher legally binding minimum remain payable.',
                          rateDefault=None, rateStatus='No role has a verified pay rate in this planning dataset.',
                          superPct=12, superBasis='Qualifying earnings for payments from 1 July 2026; verify each component and worker.',
                          superTiming='Generally received by the fund within seven business days after payday; check statutory exceptions.',
                          cHour='Community participation has its own ledger and purpose. Employment status follows the actual relationship; employee hours and required employee training belong in payroll.'),
              costInputs=[
                  dict(key='awardRate', label='Verified ordinary hourly base', unit='AUD/hour', default=None, meaning='The current minimum for the identified award or agreement and classification.', evidence='Award clause or pay guide, effective date, duties and classification review.'),
                  dict(key='premiumPct', label='Co-operative pay premium', unit='%', minimum=0, maximum=15, meaning='The chosen addition to the verified base hourly rate.', evidence='Approved remuneration policy and employment contract.'),
                  dict(key='paidHours', label='Paid hours', unit='hours/year', meaning='Paid ordinary hours, including required work-related training; paid annual leave is already within ordinary full-year pay for permanent employees.', evidence='Employment fraction, work pattern and roster.'),
                  dict(key='casualLoadingPct', label='Casual loading', unit='%', meaning='The casual loading required by the applicable instrument, with its specified interaction with other rates.', evidence='Current award or agreement and employment type.'),
                  dict(key='penaltiesAnnual', label='Overtime, penalties and allowances', unit='AUD/year', meaning='Additional annual costs from the actual roster, duties and industrial instrument.', evidence='Roster-based pay calculation; do not simply apply every loading to all hours.'),
                  dict(key='leaveLoadingPct', label='Applicable leave loading', unit='%', meaning='Loading on the relevant leave payments where required, separate from the ordinary paid leave already included in salary.', evidence='Award or agreement and applicable leave hours.'),
                  dict(key='superEarningsPct', label='Share of modelled pay treated as qualifying earnings', unit='%', meaning='A planning allocation of wage components to the super calculation; final payroll must use the statutory component-by-component rules.', evidence='Payroll earnings mapping and worker eligibility.'),
                  dict(key='employerCostAllowance', label='Other employer costs', unit='AUD/year or selected %', meaning='Workers compensation, applicable payroll tax, recruitment, training, leave cover and other identified costs.', evidence='Insurance quote, payroll-tax grouping assessment and staffing plan.'),
              ],
              roles=[
                  dict(id='ROLE-01', name='AI, software, engineering or scientific professional', candidateSourceIds=['AWARD-01'],
                       classification=None, rateAUD=None, rateVerified=False, check='Confirm professional duties, qualifications or equivalent experience and award coverage.'),
                  dict(id='ROLE-02', name='VET trainer, assessor or post-secondary teacher', candidateSourceIds=['AWARD-02'],
                       classification=None, rateAUD=None, rateVerified=False, check='Confirm provider industry, teaching duties, classification, workload provisions and any enterprise agreement.'),
                  dict(id='ROLE-03', name='Administration, membership and finance support', candidateSourceIds=['AWARD-03','AWARD-02'],
                       classification=None, rateAUD=None, rateVerified=False, check='Confirm mainly clerical duties and whether an industry award supplies the appropriate classification.'),
                  dict(id='ROLE-04', name='Electrical, electronic or communications installation', candidateSourceIds=['AWARD-04'],
                       classification=None, rateAUD=None, rateVerified=False, check='Check contracting coverage, trade or apprentice classification, licences, travel, tools and on-call obligations.'),
                  dict(id='ROLE-05', name='Physical-security service', candidateSourceIds=['AWARD-05'],
                       classification=None, rateAUD=None, rateVerified=False, check='Check industry and employment arrangement; in-house security needs its own coverage assessment.'),
                  dict(id='ROLE-06', name='Cyber operations, lab support or deployment technician', candidateSourceIds=['AWARD-01','AWARD-04'],
                       classification=None, rateAUD=None, rateVerified=False, check='These are investigation starting points. Technical duties may require a different award; identify the employer industry and actual work first.'),
                  dict(id='ROLE-07', name='Community facilitator or member-service worker', candidateSourceIds=[],
                       classification=None, rateAUD=None, rateVerified=False, check='Assess actual services and employer industry to find coverage; do not assign an award from the title alone.'),
              ],
              process=['Write the actual duties and employer industry.', 'Check an enterprise agreement and relevant award coverage.', 'Select classification, employment type and current rate.', 'Apply the chosen 0–15% premium.', 'Cost the roster and all applicable entitlements.', 'Verify super, insurance, payroll tax and payment timing.'],
              sources=award_sources, legalSourceIds=['LEG-10','LEG-11','LEG-12','LEG-13','LEG-22','LEG-23','LEG-44'])

for source in sources:
    source['isProposal'] = False
    source['authorityLevel'] = {'law': 'primary-legislation', 'regulation': 'delegated-legislation',
                               'standard': 'binding-legislative-instrument', 'regulator-guidance': 'official-guidance',
                               'programme-guidance': 'administrator-guidance', 'public-policy': 'public-administration-framework',
                               'historical-evidence': 'official-historical-evidence'}[source['type']]
sources[27]['authorityLevel'] = 'binding-ministerial-investment-mandate'

catalogue = dict(updatedAt=DATE, schemaVersion='1.0',
                 scope='Australian community compute financing, with Queensland pilot implementation and Commonwealth funding. Each record identifies a relevant legal or programme question; applicability must be established for the particular entity and transaction.',
                 currency='AUD',
                 sourcePolicy='Official legislation, regulators, government programme administrators and public audit evidence. Summaries are paraphrases; full official texts are not bundled in this registry.',
                 effectiveDatePolicy='An effectiveDate is supplied only where a relevant commencement or observed compilation date was identified. checkedAt records research, not a certification that every section has been legally reviewed.',
                 sources=sources)
fund_catalogue = dict(updatedAt=DATE, schemaVersion='1.0', currency='AUD',
                      scope='Selected public finance, training, grant, procurement and tax routes to assess. A programme’s existence does not establish this project’s eligibility or award.',
                      recognitionRule='All default committed amounts are zero. Record a commitment only after authorised approval and the required executed instrument. Store opportunity cases separately.',
                      options=funding)

def write_json(path, content):
    path.write_text(json.dumps(content, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')

write_json(DATA/'legal-sources.json', catalogue)
write_json(DATA/'funding-programmes.json', fund_catalogue)
write_json(DATA/'award-guidance.json', awards)

with (RAG/'sources.jsonl').open('w', encoding='utf-8') as stream:
    for source in sources:
        record = dict(recordKind='official-source-summary', **source,
                      text=source['summary'], fullTextIncluded=False,
                      retrievalInstruction='Fetch and version the official source; review the cited provisions and applicability conditions before using this summary for a transaction.')
        stream.write(json.dumps(record, ensure_ascii=False)+'\n')
with (RAG/'funding-options.jsonl').open('w', encoding='utf-8') as stream:
    for item in funding:
        stream.write(json.dumps(dict(recordKind='funding-route', **item), ensure_ascii=False)+'\n')
with (RAG/'award-sources.jsonl').open('w', encoding='utf-8') as stream:
    for item in award_sources:
        stream.write(json.dumps(dict(recordKind='award-or-employer-cost-source', **item), ensure_ascii=False)+'\n')

manifest = dict(updatedAt=DATE, purpose='Source acquisition queue for versioned Legal RAG ingestion.',
                fullTextsDownloaded=False, items=[dict(sourceId=s['id'], title=s['title'], url=s['url'],
                citedProvisions=s['sections'], acquisitionStatus='source-pointer-only', retrievedAt=None,
                officialVersion=None, sha256=None, applicabilityStatus='requires-project-assessment') for s in sources])
write_json(RAG/'fetch-manifest.json', manifest)

matrix = ['# Official source matrix', '', f'Research date: {DATE}. The registry distinguishes law, binding standards, government policy, programme guidance and historical evidence. Full texts remain at the official links.', '', '| ID | Source | Type | Jurisdiction | Key tags |', '| --- | --- | --- | --- | --- |']
for source in sources:
    matrix.append(f"| {source['id']} | [{source['title']}]({source['url']}) | {source['type']} | {source['jurisdiction']} | {', '.join(source['tags'])} |")
(RAG/'source-matrix.md').write_text('\n'.join(matrix)+'\n', encoding='utf-8')

assert len(sources)==45 and len(funding)==12
ids={s['id'] for s in sources}
assert len(ids)==len(sources)
assert all(ref in ids for f in funding for ref in f['sourceIds'])
assert all(s['url'].startswith('https://') and s['sections'] for s in sources)
print(f'Wrote {len(sources)} legal sources, {len(funding)} funding routes, {len(award_sources)} award/employer-cost sources and RAG files.')
