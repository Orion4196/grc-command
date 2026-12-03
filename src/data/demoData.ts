import {
  ControlRecord,
  DefenseLineProfile,
  ExceptionIssueRecord,
  GrcAppState,
  InterviewQuestion,
  OwnershipScenario,
} from '../types/grc';

export const DEFENSE_LINE_PROFILES: DefenseLineProfile[] = [
  {
    id: '1LoD',
    title: 'First Line of Defense (1LoD)',
    subtitle: 'Business Units & IT Control Owners',
    shortRole: 'Owns risk, operates controls, uploads evidence, and executes remediation.',
    reportingLine: 'Reports to Chief Executive Officer (CEO) & Business Unit Heads',
    mandate:
      'Frontline management directly generates revenue and operational exposure. Because they make daily architectural, commercial, and staffing decisions, they own the risks created and are solely accountable for designing, executing, and remediating internal controls.',
    coreResponsibilities: [
      'Own inherent and residual risk within assigned business processes and technical assets',
      'Operate preventive and detective controls daily/monthly/quarterly per corporate standards',
      'Upload accurate, complete control evidence and execute Management Action Plans (MAPs)',
      'Identify emerging operational issues early and submit formal Policy Exception requests when standards cannot be met',
    ],
    deliverables: [
      'Quarterly User Access Review (UAR) sign-offs',
      'Vulnerability patch logs & change-ticket approvals',
      'Root-cause CAPA remediation milestones & closure evidence',
    ],
    boundaryWarning:
      '1LoD cannot unilaterally waive corporate policy or self-certify independent audit closure on High/Critical issues.',
    exampleRoles: ['VP of Engineering', 'Payment Operations Director', 'Cloud Platform Lead', 'HRIS Application Owner'],
  },
  {
    id: '2LoD',
    title: 'Second Line of Defense (2LoD)',
    subtitle: 'Enterprise GRC, Risk & Compliance',
    shortRole: 'Sets policy & frameworks, monitors KRIs, governs exceptions, and challenges 1LoD.',
    reportingLine: 'Reports to Chief Risk Officer (CRO) / General Counsel with dotted line to Board Risk Committee',
    mandate:
      'Provides independent oversight, enterprise frameworks, and Effective Challenge to the First Line. Translates Board Risk Appetite into actionable standards, aggregates cross-entity risk posture, and governs policy exceptions without assuming operational ownership of 1LoD controls.',
    coreResponsibilities: [
      'Author corporate risk frameworks, policies, Authority Document mappings, and Risk Appetite tolerances',
      'Exercise Effective Challenge over 1LoD risk ratings, compensating controls, and remediation SLAs',
      'Operate the IRM platform, track KRI/KCI dashboards, and govern Policy Exception lifecycles',
      'Aggregate enterprise residual risk and brief the Executive Risk Committee & Board',
    ],
    deliverables: [
      'Board Risk Committee quarterly KRI / KCI executive pack',
      'Policy Exception governance & delegated authority decisions',
      'Harmonized Common Control Framework & regulatory horizon scanning',
    ],
    boundaryWarning:
      '2LoD must NEVER write 1LoD operational SOPs, patch systems, or execute business controls—doing so compromises independent challenge.',
    exampleRoles: ['AVP Enterprise GRC', 'Senior Manager IT Risk', 'Chief Risk Officer', 'Regulatory Compliance Lead'],
  },
  {
    id: '3LoD',
    title: 'Third Line of Defense (3LoD)',
    subtitle: 'Internal Audit',
    shortRole: 'Independent assurance and validation of control design (ToD) and operating effectiveness (ToE).',
    reportingLine: 'Reports functionally to Board Audit Committee (administratively to CEO)',
    mandate:
      'Delivers objective, independent assurance to the Board Audit Committee on the effectiveness of both 1LoD control execution and 2LoD risk governance. Evaluates Test of Design (ToD) and Test of Operating Effectiveness (ToE) free from management influence.',
    coreResponsibilities: [
      'Execute risk-based annual audit plans covering Tier 1 entities, SOX ITGCs, and regulatory readiness',
      'Perform independent Test of Design (ToD) and Test of Operating Effectiveness (ToE) sampling',
      'Issue formal Audit Findings rated by severity and verify independent validation of closure evidence',
      'Assess whether 2LoD oversight and Risk Committee governance are operating effectively',
    ],
    deliverables: [
      'Independent Audit Reports & SOX 404 deficiency evaluations',
      'Formal closure validation memos for High/Critical findings & Material Weaknesses',
      'Direct executive sessions with the Board Audit Committee',
    ],
    boundaryWarning:
      '3LoD must remain strictly independent—never owning risk appetite decisions, approving policy exceptions, or designing management controls.',
    exampleRoles: ['Chief Audit Executive (CAE)', 'VP Internal Audit', 'IT Audit Senior Manager', 'SOX Assurance Lead'],
  },
];

export const OWNERSHIP_SCENARIOS: OwnershipScenario[] = [
  {
    id: 'sc-1',
    scenario: 'Approving a temporary 90-day policy exception for a legacy billing server',
    context: 'Engineering cannot upgrade TLS prior to Q4 freeze and proposed network segmentation as a compensating control.',
    correctLine: '2LoD',
    explanation:
      'Enterprise GRC (2LoD) governs the Policy Exception lifecycle, challenges the strength of the compensating control, and approves within delegated charter authority (or escalates to the Risk Committee). 1LoD submits the request and accepts residual risk, but cannot approve its own policy bypass.',
    interviewTrap:
      'Never say "2LoD accepts the risk." 1LoD owns and accepts the business risk; 2LoD governs the exception workflow and provides Effective Challenge.',
  },
  {
    id: 'sc-2',
    scenario: 'Patching a critical remote-code-execution vulnerability on the Payment Gateway',
    context: 'A CVSS 9.8 vulnerability was flagged during weekly scanning with a 7-day remediation SLA.',
    correctLine: '1LoD',
    explanation:
      'IT Infrastructure & Engineering (1LoD) own production assets, deploy the security patch through change management, and upload verification scan evidence.',
    interviewTrap:
      '2LoD monitors the SLA and escalates if breached, but never logs into production servers to apply fixes.',
  },
  {
    id: 'sc-3',
    scenario: 'Running an independent SOC 2 Type II readiness and operating effectiveness test',
    context: 'Sampling 25 production change tickets across the past 6 months to verify separation of duties.',
    correctLine: '3LoD',
    explanation:
      'Internal Audit (3LoD) conducts independent Test of Design (ToD) and Test of Operating Effectiveness (ToE) to provide objective assurance to the Audit Committee and prepare for external auditors.',
    interviewTrap:
      'Distinguish 2LoD "control self-assessment monitoring" from 3LoD "independent assurance testing."',
  },
  {
    id: 'sc-4',
    scenario: 'Defining enterprise Risk Appetite thresholds and KRI escalation triggers for the Board',
    context: 'Setting Red/Amber/Green thresholds for Issue Aging and Unpatched High-Risk Assets ahead of FY2027.',
    correctLine: '2LoD',
    explanation:
      'Enterprise Risk / GRC (2LoD) designs the Risk Appetite Framework, calibrates quantitative KRI tolerances, and presents them to the Executive Risk Committee and Board for formal ratification.',
    interviewTrap:
      '3LoD audits whether the firm operates within Risk Appetite, but 3LoD must never set the Risk Appetite itself.',
  },
  {
    id: 'sc-5',
    scenario: 'Executing quarterly User Access Reviews (UAR) for the HR SaaS & Payroll platform',
    context: 'Reviewing 420 active privileged and payroll accounts to revoke terminated or transferred employees.',
    correctLine: '1LoD',
    explanation:
      'Business & Application Control Owners (1LoD) operate preventive/detective controls, certify entitlement appropriateness, and trigger access revocations.',
    interviewTrap:
      'When 1LoD asks GRC to "just run the access review for us," an AVP must hold firm—2LoD can automate the workflow, but 1LoD must certify entitlement accuracy.',
  },
  {
    id: 'sc-6',
    scenario: 'Validating remediation closure evidence for a High-rated Audit Issue before formal closure',
    context: '1LoD claims their Management Action Plan (MAP) is complete after deploying automated IAM deprovisioning.',
    correctLine: '3LoD',
    explanation:
      'Internal Audit (3LoD) independently re-tests the remediated control over a sustainability window before formally closing High/Critical audit findings for Audit Committee reporting.',
    interviewTrap:
      'Closing a High audit finding solely on 1LoD’s verbal confirmation is a classic driver of Repeat Findings.',
  },
];

export const INITIAL_CONTROLS: ControlRecord[] = [
  {
    id: 'CTL-PAY-001',
    name: 'Cardholder Data Tokenization & AES-256 Encryption at Rest',
    entity: 'Payment Gateway Core',
    entityTier: 'Tier 1 Critical',
    authorityDoc: 'PCI-DSS v4.0 Req 3.5',
    owner: 'M. Vance (VP Payments Eng)',
    frequency: 'Continuous',
    tod: 'Effective',
    toe: 'Effective',
    lastTested: '2026-11-12',
    evidenceSummary: 'Automated KMS key rotation verified via AWS Config CCM feed across 100% of production vaults.',
  },
  {
    id: 'CTL-HRS-004',
    name: 'Quarterly Privileged User Access Recertification (UAR)',
    entity: 'HR SaaS & Payroll',
    entityTier: 'Tier 2 Core',
    authorityDoc: 'SOX 404 ITGC · ISO 27001 A.5.18',
    owner: 'D. Patel (Dir. People Systems)',
    frequency: 'Quarterly',
    tod: 'Effective',
    toe: 'Needs Attention',
    lastTested: '2026-10-29',
    evidenceSummary: '3 of 42 privileged payroll accounts lacked documented manager sign-off within the 15-day SLA window.',
  },
  {
    id: 'CTL-CDL-012',
    name: 'Automated PII Data Loss Prevention & Egress Blocking',
    entity: 'Cloud Data Lake',
    entityTier: 'Tier 1 Critical',
    authorityDoc: 'GDPR Art. 32 · SOC 2 CC6.7',
    owner: 'R. Chen (Head of Data Platform)',
    frequency: 'Continuous',
    tod: 'Effective',
    toe: 'Deficient',
    lastTested: '2026-11-04',
    evidenceSummary: 'DLP policy rule misconfiguration allowed unmasked analytics export to a staging S3 bucket for 11 days.',
  },
  {
    id: 'CTL-LED-008',
    name: 'Segregation of Duties (SoD) in Production Ledger Releases',
    entity: 'Core Banking Ledger',
    entityTier: 'Tier 1 Critical',
    authorityDoc: 'SOX 404 ITGC · FFIEC',
    owner: 'K. Osei (VP Core Engineering)',
    frequency: 'Daily',
    tod: 'Effective',
    toe: 'Effective',
    lastTested: '2026-11-19',
    evidenceSummary: 'CI/CD branch protection prevented self-approval on 100% of 148 Q4 ledger deployments.',
  },
  {
    id: 'CTL-IAM-019',
    name: 'Phishing-Resistant Hardware MFA for Admin Consoles',
    entity: 'Identity & Access Platform',
    entityTier: 'Tier 1 Critical',
    authorityDoc: 'NIST 800-53 IA-2 · DORA Art. 9',
    owner: 'S. Lindqvist (Dir. IAM Security)',
    frequency: 'Continuous',
    tod: 'Effective',
    toe: 'Effective',
    lastTested: '2026-11-21',
    evidenceSummary: 'FIDO2 hardware tokens enforced across 100% of production AWS, GCP, and Okta super-admin sessions.',
  },
  {
    id: 'CTL-VND-023',
    name: 'Third-Party OAuth Token Rotation & Mutual TLS Enforcement',
    entity: 'Vendor API Hub',
    entityTier: 'Tier 2 Core',
    authorityDoc: 'SOC 2 CC6.1 · PCI-DSS Req 4.2',
    owner: 'T. Alvarez (VP Partner Integrations)',
    frequency: 'Monthly',
    tod: 'Needs Attention',
    toe: 'Needs Attention',
    lastTested: '2026-11-08',
    evidenceSummary: 'Two legacy merchant settlement connectors still authenticate using static 180-day API keys pending migration.',
  },
];

export const INITIAL_EXCEPTIONS: ExceptionIssueRecord[] = [
  {
    id: 'EXC-2026-041',
    type: 'Policy Exception',
    title: 'Deferred TLS 1.3 Upgrade on Legacy Settlement Bridge',
    entity: 'Vendor API Hub',
    severity: 'High',
    owner: 'T. Alvarez (VP Partner Integrations)',
    agingDays: 64,
    expiryDate: '2026-11-15',
    isOverdue: true,
    isUnpatchedAssetRelated: true,
    compensatingControl: 'Dedicated IPsec VPN tunnel with strict IP allow-listing and 24/7 SOC packet-anomaly alerting.',
    businessJustification: 'Two Tier-1 merchant acquirers require Q1 2027 gateway upgrade window to avoid $14M/day settlement outage.',
    status: 'Pending Review',
  },
  {
    id: 'ISS-2026-118',
    type: 'Audit Issue',
    title: 'Unmasked PII Export Path in Staging Analytics Pipeline',
    entity: 'Cloud Data Lake',
    severity: 'Critical',
    owner: 'R. Chen (Head of Data Platform)',
    agingDays: 104,
    expiryDate: '2026-10-30',
    isOverdue: true,
    compensatingControl: 'Bucket public access blocked; manual daily IAM audit log review by Data Security team.',
    businessJustification: 'Full tokenization refactor collided with Q3 regulatory reporting migration; engineering requesting 45-day extension.',
    status: 'Pending Review',
  },
  {
    id: 'ISS-2026-127',
    type: 'Audit Issue',
    title: 'Unpatched Critical OpenSSL Nodes in Payment Microservices',
    entity: 'Payment Gateway Core',
    severity: 'Critical',
    owner: 'M. Vance (VP Payments Eng)',
    agingDays: 96,
    expiryDate: '2026-11-01',
    isOverdue: true,
    isUnpatchedAssetRelated: true,
    compensatingControl: 'WAF virtual patching rules active at edge; internal lateral movement micro-segmentation enforced.',
    businessJustification: 'Holiday peak traffic code freeze paused base AMI rebuilds until post-Cyber Week change window.',
    status: 'Pending Review',
  },
  {
    id: 'EXC-2026-052',
    type: 'Policy Exception',
    title: 'Temporary Service Account Password Rotation Extension (90d to 120d)',
    entity: 'HR SaaS & Payroll',
    severity: 'Medium',
    owner: 'D. Patel (Dir. People Systems)',
    agingDays: 28,
    expiryDate: '2027-01-15',
    isOverdue: false,
    compensatingControl: 'Account locked to single payroll batch IP, interactive shell login disabled, SIEM impossible-travel alerts active.',
    businessJustification: 'Workday connector OAuth migration scheduled in Sprint 44; manual secret swap risks payroll cutoff failure.',
    status: 'Pending Review',
  },
  {
    id: 'ISS-2026-133',
    type: 'Audit Issue',
    title: 'Delayed Terminated Contractor Access Revocation (>24h SLA)',
    entity: 'Identity & Access Platform',
    severity: 'High',
    owner: 'S. Lindqvist (Dir. IAM Security)',
    agingDays: 47,
    expiryDate: '2026-12-20',
    isOverdue: false,
    compensatingControl: 'Weekly manual reconciliation between Vendor Management System and Okta active directory.',
    businessJustification: 'Third-party staffing agency feeds lack automated offboarding webhooks; API connector currently in UAT.',
    status: 'Pending Review',
  },
  {
    id: 'EXC-2026-059',
    type: 'Policy Exception',
    title: 'Delayed Container Image Vulnerability Remediation on Legacy Reporting Node',
    entity: 'Core Banking Ledger',
    severity: 'High',
    owner: 'K. Osei (VP Core Engineering)',
    agingDays: 72,
    expiryDate: '2026-11-20',
    isOverdue: true,
    isUnpatchedAssetRelated: true,
    compensatingControl: 'Read-only container filesystem with runtime eBPF behavioral blocking and zero internet egress.',
    businessJustification: 'Upstream vendor library patch breaks legacy PDF ledger export; replacement microservice launches in January.',
    status: 'Pending Review',
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'q-1',
    number: 1,
    competency: 'Risk Acceptance & Escalation',
    difficulty: 'Executive Escalation',
    question:
      'A VP of Engineering asks you to accept a High Risk outside your authority to hit a product launch deadline. How do you respond?',
    interviewerLens:
      'Tests whether you enforce Governance Charter limits and 3LoD accountability without acting as an inflexible "Department of No."',
    framework: {
      governancePrinciple:
        '2LoD does not "accept" operational risk—1LoD owns risk acceptance, strictly within Board-approved Delegated Authority. High risks exceeding AVP authority must follow formal Policy Exception and Risk Committee escalation with validated Compensating Controls.',
      keyJargonKeys: ['risk_appetite', 'policy_exception', 'compensating_control', 'charter', 'effective_challenge'],
      starStructure: {
        framing:
          'Acknowledge the commercial urgency immediately: "I want this product launch to succeed safely—let’s look at how we keep the launch date without bypassing Board governance."',
        governanceAction:
          'Quantify the Residual Risk against our Risk Appetite statement and clarify Charter boundaries: an AVP cannot unilaterally waive a High risk. Co-design a time-bound Policy Exception (e.g., 60–90 days) backed by verifiable Compensating Controls (e.g., feature flags, WAF rules, restricted rollout cohort) and a binding Management Action Plan (MAP).',
        executiveTradeoff:
          'If Compensating Controls reduce Residual Risk to Moderate within my delegated authority, we approve time-bound. If Residual Risk remains High, I expedite an emergency Executive Risk Committee / CRO review where the VP of Engineering formally signs off on risk ownership.',
        measurableOutcome:
          'In prior roles, this structured "safe-to-launch" exception protocol preserved 100% of commercial launch dates while keeping 100% of High risk acceptances transparently governed at the CRO/Board level.',
      },
      redFlags: [
        'Saying "I would just approve it once to be a team player" (fatal governance failure).',
        'Saying "I would block the launch outright" without offering compensating controls or escalation options ("Department of No" mentality).',
        'Claiming 2LoD accepts the risk instead of the Business/Engineering executive.',
      ],
    },
  },
  {
    id: 'q-2',
    number: 2,
    competency: 'Cultural Shift & Value Creation',
    difficulty: 'AVP Core',
    question:
      'The business views GRC as a bureaucratic bottleneck. How do you shift the perception to a business enabler?',
    interviewerLens:
      'Tests executive influence, operational empathy, and whether you modernize legacy spreadsheet-driven GRC into scalable automation.',
    framework: {
      governancePrinciple:
        'Friction comes from redundant controls and manual evidence chasing—not from governance itself. Shift GRC from "audit policing" to "engineered guardrails" through Control Rationalization, Continuous Control Monitoring (CCM), and commercial alignment.',
      keyJargonKeys: ['control_rationalization', 'ccm', 'authority_documents', 'risk_appetite'],
      starStructure: {
        framing:
          'Validate the business’s frustration through a 30-day listening tour: measure how many engineering hours are lost each quarter to duplicate screenshots across SOC 2, ISO 27001, and PCI-DSS.',
        governanceAction:
          'Execute Control Rationalization using a harmonized Common Control Framework ("test once, comply many") to cut redundant evidence requests by 35–45%. Replace manual quarterly sampling on Tier 1 systems with API-driven Continuous Control Monitoring (CCM).',
        executiveTradeoff:
          'Embed GRC "shift-left" checkpoints directly into existing Jira/CI-CD product workflows rather than separate GRC portals, and tie compliance milestones directly to enterprise sales velocity (e.g., faster enterprise security questionnaires and clean SOC 2 reports closing deals faster).',
        measurableOutcome:
          'Demonstrate tangible hours returned to Engineering alongside higher Control Effectiveness Rates—transforming GRC from a cost center into a revenue-enabling trust engine.',
      },
      redFlags: [
        'Relying only on "better communication" or "more training slides" without removing actual operational friction.',
        'Offering to lower Risk Appetite or weaken controls just to make the business happier.',
        'Ignoring the commercial link between strong GRC posture and enterprise customer acquisition.',
      ],
    },
  },
  {
    id: 'q-3',
    number: 3,
    competency: 'Executive Onboarding',
    difficulty: 'AVP Core',
    question:
      'What do you assess in your First 30-60-90 Days taking over a fragmented GRC program?',
    interviewerLens:
      'Tests structured executive leadership: triaging existential risk first, establishing governance foundations second, and scaling automation third.',
    framework: {
      governancePrinciple:
        'Do not launch a massive tool migration on Day 1. First stabilize existential regulatory and audit exposure, second establish clear RACI and Risk Appetite governance, third institutionalize scalable IRM workflows and metrics.',
      keyJargonKeys: ['charter', 'raci', 'issue_aging', 'risk_aggregation', 'ccm'],
      starStructure: {
        framing:
          'Days 1–30 (Triage & Listen): Audit the crown-jewel Entity inventory, pull all aged Critical/High Audit Issues (>90 days), inspect active Policy Exceptions, review upcoming regulatory exams, and interview 1LoD VPs and 3LoD Internal Audit to map friction points.',
        governanceAction:
          'Days 31–60 (Stabilize & Govern): Refresh the Governance Charter and RACI matrix so every Tier 1 control has one Accountable owner. Implement a unified Common Control Framework and launch a clean KRI/KCI executive baseline dashboard.',
        executiveTradeoff:
          'Days 61–90 (Scale & Quick Wins): Close 2–3 high-visibility aged issues via structured Management Action Plans, automate the top 5 highest-friction ITGCs via CCM, and publish a 12-month GRC Maturity Roadmap approved by the Risk Committee.',
        measurableOutcome:
          'Deliver immediate executive visibility into Residual Risk within 60 days and measurable reduction in audit prep hours by Day 90 without disrupting ongoing regulatory obligations.',
      },
      redFlags: [
        'Immediately proposing to rip-and-replace ServiceNow/Archer before diagnosing process and ownership gaps.',
        'Forgetting to meet 3LoD (Internal Audit) and External Auditors in the first 30 days.',
        'Listing generic HR onboarding activities instead of risk-prioritized triage.',
      ],
    },
  },
  {
    id: 'q-4',
    number: 4,
    competency: 'Board & Committee Reporting',
    difficulty: 'Board Level',
    question:
      'How do you measure GRC program success to the Board beyond just counting closed tickets?',
    interviewerLens:
      'Separates operational analysts (activity counters) from AVPs who communicate outcome-based risk posture in Boardroom language.',
    framework: {
      governancePrinciple:
        'The Board does not care how many Jira tickets GRC closed; they care whether Residual Risk is staying within Risk Appetite, whether systemic concentration risks are emerging, and whether capital/remediation is reducing probable loss.',
      keyJargonKeys: ['kri', 'kci', 'risk_appetite', 'risk_aggregation', 'fair_ale'],
      starStructure: {
        framing:
          'Contrast vanity activity metrics ("450 controls tested") with decision-grade executive telemetry organized into four Board pillars: Risk Trajectory, Control Sustainability, Remediation Velocity, and Commercial Trust.',
        governanceAction:
          'Present forward-looking KRIs against Red/Amber/Green Risk Appetite thresholds (e.g., Critical Issue Aging >90 days, Unpatched Tier-1 Exposure) paired with KCIs (Control Effectiveness Rate, First-Time Audit Pass Rate, and Repeat Finding Rate).',
        executiveTradeoff:
          'Use Risk Aggregation across entities to surface thematic exposures (e.g., IAM or third-party concentration) and apply FAIR / ALE quantification to show how security and GRC spend reduced financial loss exposure.',
        measurableOutcome:
          'Every Board deck fits on a concise 1-page executive scorecard with clear "Ask / Decision Required" callouts so directors spend time on strategic risk trade-offs rather than operational noise.',
      },
      redFlags: [
        'Showing a 40-slide operational dump of raw vulnerability counts or policy document counts.',
        'Confusing KRIs (risk exposure signals) with KCIs (control health signals).',
        'Reporting only Green metrics ("watermelon reporting"—green on the outside, red inside).',
      ],
    },
  },
  {
    id: 'q-5',
    number: 5,
    competency: 'Accountability & Escalation',
    difficulty: 'Executive Escalation',
    question:
      'How do you handle a Control Owner who repeatedly misses remediation SLAs?',
    interviewerLens:
      'Tests conflict resolution, root-cause diagnosis, and disciplined escalation backed by governance mechanics rather than passive nagging.',
    framework: {
      governancePrinciple:
        'Repeated SLA misses are either a capacity/resourcing bottleneck or a Tone-in-the-Middle accountability gap. Diagnose privately first, require a milestone-driven Management Action Plan, and escalate transparently through Risk Committee governance if non-compliance persists.',
      keyJargonKeys: ['issue_aging', 'map', 'raci', 'tone_at_the_top', 'effective_challenge'],
      starStructure: {
        framing:
          'Avoid immediate public shaming—hold a direct working session with the Control Owner to diagnose the real blocker: is it competing roadmap priorities, missing engineering dependencies, or unclear closure evidence?',
        governanceAction:
          'Enforce strict extension governance: no SLA extension is granted informally. Require a documented Management Action Plan (MAP) with bi-weekly intermediate milestones, interim Compensating Controls to cap Residual Risk, and VP-level co-signoff.',
        executiveTradeoff:
          'If milestones slip a second time, activate the Governance Charter escalation ladder: spotlight the aged issue by Accountable Executive name on the monthly Executive Risk Committee scorecard (visibility drives behavior) and link Issue Aging KRIs to leadership performance scorecards.',
        measurableOutcome:
          'Eliminates chronic "rolling target dates," reduces >90-day aged issues, and reinforces consistent Tone at the Top without fracturing working relationships.',
      },
      redFlags: [
        'Repeatedly moving due dates silently in the GRC tool to keep dashboards looking green.',
        'Offering to have the 2LoD GRC team do the remediation work for them.',
        'Escalating directly to the CEO on the first miss without diagnosing root cause with the owner.',
      ],
    },
  },
  {
    id: 'q-6',
    number: 6,
    competency: 'Control Assurance Failure',
    difficulty: 'Board Level',
    question:
      'Internal Audit (3LoD) just flagged a Repeat Finding on SOX User Access Reviews two months before fiscal year-end. What is your immediate Management Action Plan?',
    interviewerLens:
      'Tests technical SOX/ITGC mastery (ToD vs. ToE, Deficiency Aggregation, Material Weakness mitigation) under tight fiscal deadlines.',
    framework: {
      governancePrinciple:
        'With 60 days to year-end, you must run a dual-track response: immediately contain financial-statement misstatement exposure via Compensating Controls and lookback testing, while executing a systemic CAPA so external auditors do not escalate the Repeat Finding into a Material Weakness.',
      keyJargonKeys: ['repeat_finding', 'material_weakness', 'tod_toe', 'compensating_control', 'capa'],
      starStructure: {
        framing:
          'Convene a rapid-response war room within 48 hours with 1LoD Application Owners, 3LoD Internal Audit, and the Controller/SOX PMO—never wait for the formal audit report draft.',
        governanceAction:
          'Track 1 (Year-End Containment): Perform a 100% population lookback review of all privileged and terminated accounts to prove zero unauthorized financial transactions occurred, and validate independent detective Compensating Controls (e.g., automated ledger journal-entry reconciliations) to cap severity below Material Weakness. Track 2 (Root-Cause CAPA): Fix the systemic breakdown (e.g., automating HR-to-IAM deprovisioning and locking UAR sign-off workflows).',
        executiveTradeoff:
          'Align early with External Auditors on the exact remediation window and sample size required for re-testing ToD and ToE before year-end close; transparently brief the Audit Committee Chair with no surprises.',
        measurableOutcome:
          'Contains SOX deficiency severity, prevents a public Material Weakness disclosure, and permanently eliminates the manual failure point causing the Repeat Finding.',
      },
      redFlags: [
        'Assuming a quick manual re-certification fixes a Repeat Finding without root-cause CAPA.',
        'Hiding the finding from External Auditors or the Audit Committee until the final closing meeting.',
        'Failing to verify whether unauthorized activity actually occurred during the control failure window.',
      ],
    },
  },
  {
    id: 'q-7',
    number: 7,
    competency: 'Third-Party & Concentration Risk',
    difficulty: 'Executive Escalation',
    question:
      'A critical FinTech payment processor refuses to share their SOC 2 report or remediate a critical pen-test finding, but switching vendors takes 18 months. How do you manage this?',
    interviewerLens:
      'Tests pragmatic Third-Party Risk Management (TPRM), contractual leverage, Compensating Controls, and concentration risk governance.',
    framework: {
      governancePrinciple:
        'When exit is not immediately viable, manage the vendor through a multi-layered containment strategy: technical isolation (Compensating Controls), contractual/commercial escalation, formal Risk Committee acceptance of interim Residual Risk, and a funded 18-month exit/dual-rail roadmap.',
      keyJargonKeys: ['compensating_control', 'inherent_residual_risk', 'risk_aggregation', 'policy_exception'],
      starStructure: {
        framing:
          'Recognize this as a Tier-1 Concentration Risk—not a routine questionnaire delay. Immediately involve Legal, Procurement, InfoSec Architecture, and the Business Unit Head.',
        governanceAction:
          'Layer 1 (Technical Containment): Deploy Compensating Controls inside our perimeter—strict API scope minimization, tokenization before egress, anomaly rate-limiting, and enhanced SIEM monitoring on that integration. Layer 2 (Commercial Leverage): Invoke Right-to-Audit clauses, executive-to-executive CRO escalation, or withhold renewal/volume expansion.',
        executiveTradeoff:
          'Present a formal High-Risk Policy Exception to the Executive Risk Committee documenting the Residual Risk alongside a costed 18-month Dual-Vendor Resilience / Exit Plan so the business does not get trapped permanently.',
        measurableOutcome:
          'Protects customer funds and regulatory standing today while turning a single-point-of-failure dependency into an executive-funded resilience initiative.',
      },
      redFlags: [
        'Demanding immediate vendor termination that would halt company revenue overnight.',
        'Sending a third automated vendor questionnaire email and waiting passively.',
        'Failing to implement internal compensating controls while the vendor remains connected.',
      ],
    },
  },
  {
    id: 'q-8',
    number: 8,
    competency: 'Risk Quantification & Budget',
    difficulty: 'Board Level',
    question:
      'The CFO pushes back on a $1.2M Continuous Control Monitoring (CCM) tool investment. How do you build the business case?',
    interviewerLens:
      'Tests commercial acumen, ROI modeling, and ability to speak CFO language (OpEx efficiency + FAIR risk reduction) rather than compliance fear.',
    framework: {
      governancePrinciple:
        'CFOs fund measurable productivity gains, avoided external audit overruns, and quantified loss reduction—never vague "compliance best practices." Build a 3-year TCO/ROI model combining hard cost savings with FAIR/ALE risk reduction.',
      keyJargonKeys: ['ccm', 'fair_ale', 'kci', 'control_rationalization'],
      starStructure: {
        framing:
          'Accept the CFO’s scrutiny as healthy capital discipline and pivot the pitch from "buying a GRC tool" to "reducing operating cost of assurance and probable loss exposure."',
        governanceAction:
          'Quantify 3 hard financial levers: (1) Engineering & 1LoD reclaimed capacity (e.g., 4,500 hours/year saved from manual screenshot collection = ~$650K productivity), (2) External audit fee reduction via 100% automated evidence reliance (~$250K/yr), and (3) FAIR-modeled ALE reduction from catching misconfigurations in 24 hours vs. 90 days.',
        executiveTradeoff:
          'Propose a phased investment option: a $300K 90-day pilot automating the top 10 highest-effort SOX/PCI controls with hard ROI gates before unlocking the remaining $900K Phase 2 funding.',
        measurableOutcome:
          'De-risks the CFO’s capital outlay, demonstrates fiscal ownership, and builds undeniable internal proof points for enterprise rollout.',
      },
      redFlags: [
        'Using fear tactics ("We’ll get fined if you don’t buy this") without financial quantification.',
        'Presenting an all-or-nothing $1.2M ask with no phased pilot or payback period.',
        'Ignoring ongoing implementation/headcount costs in the Total Cost of Ownership (TCO).',
      ],
    },
  },
  {
    id: 'q-9',
    number: 9,
    competency: '3LoD Boundaries & Independence',
    difficulty: 'AVP Core',
    question:
      'A Business Unit Head asks your 2LoD team to write their standard operating procedures and collect audit evidence because they are short-staffed. How do you handle this?',
    interviewerLens:
      'Tests whether you protect 2LoD independence under political pressure while still acting as a constructive partner.',
    framework: {
      governancePrinciple:
        '2LoD cannot author operational procedures or execute 1LoD evidence collection—doing so destroys Effective Challenge and creates an instant audit finding for self-review. Offer scalable enablement (templates, automation, coaching) while holding firm on ownership boundaries.',
      keyJargonKeys: ['3lod', 'effective_challenge', 'raci', 'ccm'],
      starStructure: {
        framing:
          'Empathize with the Business Unit Head’s staffing squeeze while clearly explaining the regulatory and audit consequence of blurred 3LoD boundaries (External Audit will flag compromised independence).',
        governanceAction:
          'Offer high-leverage 2LoD support that preserves boundaries: provide standardized SOP templates, run a 2-hour control-design workshop with their leads, and configure automated evidence connectors in the IRM tool to cut their manual collection workload by 60%.',
        executiveTradeoff:
          'If severe 1LoD understaffing threatens control operation, formally log a Resource Capacity Risk and co-sponsor a business case with the BU Head for a dedicated 1LoD Business Risk & Control Manager (BISO/BRM).',
        measurableOutcome:
          'Preserves pristine 3LoD governance integrity, solves the BU Head’s underlying workload pain sustainably, and prevents 2LoD from becoming an underpaid admin pool for 1LoD.',
      },
      redFlags: [
        'Agreeing to "temporarily" collect evidence for 1LoD (temporary always becomes permanent and breaks independence).',
        'Flatly refusing with "that’s not my job" without offering templates, automation, or resourcing escalation.',
      ],
    },
  },
  {
    id: 'q-10',
    number: 10,
    competency: 'Regulatory Change & Harmonization',
    difficulty: 'Board Level',
    question:
      'Your firm is expanding into the EU under DORA while already running SOC 2, ISO 27001, and PCI-DSS. How do you prevent audit fatigue?',
    interviewerLens:
      'Tests enterprise architecture thinking: Authority Document harmonization, Common Control Frameworks, and strategic regulatory readiness.',
    framework: {
      governancePrinciple:
        'Never build siloed compliance programs per regulation. Map new Authority Documents (DORA) into a unified Common Control Framework ("Map Once, Test Once, Comply Many") and isolate only the net-new delta requirements.',
      keyJargonKeys: ['authority_documents', 'control_rationalization', 'tod_toe', 'ccm'],
      starStructure: {
        framing:
          'Deconstruct DORA’s 5 pillars (ICT Risk Management, Incident Reporting, Operational Resilience Testing, Third-Party Risk, Information Sharing) against our existing SOC 2 / ISO 27001 / PCI-DSS baseline.',
        governanceAction:
          'Ingest DORA citations into our IRM Authority Document library to quantify overlap—typically 70–75% of foundational controls (IAM, encryption, change management) already exist. Focus 1LoD engineering effort exclusively on the 25–30% net-new DORA deltas (e.g., Threat-Led Penetration Testing, strict ICT incident reporting clocks, Register of Information for critical third parties).',
        executiveTradeoff:
          'Synchronize audit calendars across external assessors and Internal Audit into a single harmonized evidence collection window backed by CCM, so engineers submit evidence once per control instead of four times.',
        measurableOutcome:
          'Accelerates EU market entry under DORA while keeping total 1LoD compliance overhead flat despite adding a major new regulatory regime.',
      },
      redFlags: [
        'Hiring a separate siloed DORA compliance team running a separate spreadsheet tracker.',
        'Treating DORA as "just another IT security checklist" while missing critical third-party Register of Information and operational resilience testing mandates.',
      ],
    },
  },
];

export const INITIAL_APP_STATE: GrcAppState = {
  activeTab: '3lod',
  irmSubView: 'controls',
  jargonTranslatorOn: true,
  sorterAnswers: {},
  controls: INITIAL_CONTROLS,
  exceptions: INITIAL_EXCEPTIONS,
  unpatchedAssetPctBase: 4.8,
  governanceLog: [
    {
      id: 'log-seed-1',
      recordId: 'ISS-2026-118',
      action: 'Auto-Flagged Aging Breach (>90 Days)',
      rationale: 'System KRI rule detected Critical Audit Issue past 90-day Risk Appetite tolerance; queued for 2LoD review.',
      timestamp: 'Today, 08:30 AM',
    },
  ],
  interviewDrafts: {},
};
