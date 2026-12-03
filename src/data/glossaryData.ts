import { GlossaryTerm } from '../types/grc';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // GOVERNANCE & STRATEGY
  {
    key: '3lod',
    term: 'Three Lines of Defense (1LoD / 2LoD / 3LoD)',
    acronym: '3LoD',
    category: 'Governance & Strategy',
    plainEnglish:
      'An enterprise governance blueprint that separates risk ownership (1LoD: Business & IT), risk oversight and policy governance (2LoD: Enterprise GRC / Risk & Compliance), and independent assurance (3LoD: Internal Audit).',
    corporateExample:
      'At a payments firm, Engineering (1LoD) patches cloud servers, Enterprise GRC (2LoD) sets the 14-day critical patch policy and tracks breaches, and Internal Audit (3LoD) independently tests whether patching actually works.',
    avpInterviewUsage:
      '"I protect 3LoD boundaries rigorously—2LoD provides effective challenge and governance tooling, but 1LoD must retain operational control ownership so accountability never blurs."',
    aliases: ['1LoD', '2LoD', '3LoD', '1LoD/2LoD/3LoD'],
  },
  {
    key: 'risk_appetite',
    term: 'Risk Appetite vs. Risk Tolerance',
    acronym: 'Appetite / Tolerance',
    category: 'Governance & Strategy',
    plainEnglish:
      'Risk Appetite is the broad amount of risk the Board is willing to accept to pursue business goals. Risk Tolerance is the specific, measurable variance threshold around that appetite before escalation is triggered.',
    corporateExample:
      'Appetite: "Low appetite for regulatory compliance breaches." Tolerance: "Zero Critical audit issues aged past 90 days; Amber alert at 60 days."',
    avpInterviewUsage:
      '"Instead of saying no to product launches, I translate the Board’s Risk Appetite statement into objective Tolerance thresholds so executives make quantified risk-return trade-offs."',
    aliases: ['Risk Appetite', 'Risk Tolerance'],
  },
  {
    key: 'charter',
    term: 'Governance Charter',
    category: 'Governance & Strategy',
    plainEnglish:
      'The formal mandate approved by the Board or Executive Risk Committee that defines a committee or GRC function’s authority, escalation powers, voting quorum, and reporting lines.',
    corporateExample:
      'The Enterprise Risk Committee Charter authorizes an AVP to approve Medium policy exceptions up to 90 days, while High/Critical risks require CRO and Business Unit VP co-signoff.',
    avpInterviewUsage:
      '"In my first 30 days, I review the Risk Committee Charter and delegated authority matrix so escalation paths are backed by formal mandate rather than personal persuasion."',
  },
  {
    key: 'raci',
    term: 'RACI Matrix',
    acronym: 'RACI',
    category: 'Governance & Strategy',
    plainEnglish:
      'A role clarity grid mapping who is Responsible (does the work), Accountable (owns the outcome—strictly one person), Consulted (gives input), and Informed (kept updated).',
    corporateExample:
      'For quarterly User Access Reviews, the App Admin is Responsible, the VP of HR is Accountable, 2LoD GRC is Consulted on methodology, and Internal Audit is Informed.',
    avpInterviewUsage:
      '"Remediation stalls when everyone is ‘involved’ but nobody is Accountable. I establish a single-threaded Accountable executive in the RACI for every Tier 1 control domain."',
  },
  {
    key: 'tone_at_the_top',
    term: 'Tone at the Top',
    category: 'Governance & Strategy',
    plainEnglish:
      'The ethical climate and risk discipline modeled visibly by the CEO, C-Suite, and Board through incentives, budget allocation, and how they react when compliance collides with revenue targets.',
    corporateExample:
      'When a CRO delays a product release due to an unmitigated PCI-DSS gap and the CEO publicly backs the decision, Tone at the Top reinforces that controls are non-negotiable.',
    avpInterviewUsage:
      '"Controls fail when incentives contradict policy. I partner with leadership to align Tone at the Top with middle-management KPIs—what auditors call ‘Tone in the Middle.’"',
  },
  {
    key: 'effective_challenge',
    term: 'Effective Challenge',
    category: 'Governance & Strategy',
    plainEnglish:
      'The formal 2LoD responsibility to critically question, test, and push back on 1LoD risk ratings, remediation timelines, or compensating controls—backed by evidence rather than rubber-stamping.',
    corporateExample:
      '1LoD rates an unpatched API gateway as "Low Risk" because it is behind a firewall; 2LoD exercises Effective Challenge using threat intel to elevate it to High Risk.',
    avpInterviewUsage:
      '"My leadership style balances partnership with Effective Challenge—I help business leaders find compliant paths forward, while documenting formal dissent if residual risk breaches appetite."',
  },
  {
    key: 'policy_exception',
    term: 'Policy Exception',
    category: 'Governance & Strategy',
    plainEnglish:
      'A formal, time-bound governance approval allowing a system or process to temporarily deviate from a corporate policy standard, strictly contingent on documented compensating controls and executive sign-off.',
    corporateExample:
      'Granting a 90-day exception to legacy payroll middleware that cannot support modern TLS 1.3 while isolating it on a segmented VLAN with enhanced SIEM alerting.',
    avpInterviewUsage:
      '"Policy exceptions are never permanent waivers—they are time-bound risk acceptances with hard expiry dates, mandatory compensating controls, and automated escalation upon expiration."',
  },

  // RISK & METRICS
  {
    key: 'inherent_residual_risk',
    term: 'Inherent vs. Residual Risk',
    category: 'Risk & Metrics',
    plainEnglish:
      'Inherent Risk is the raw exposure before any controls exist. Residual Risk is the remaining exposure after existing controls operate—and it is what leadership decides to accept, mitigate, transfer, or avoid.',
    corporateExample:
      'A public-facing Payment Gateway has Critical Inherent Risk; after tokenization, WAF, and continuous monitoring operate effectively, Residual Risk drops to Moderate.',
    avpInterviewUsage:
      '"I focus executive discussions on Residual Risk against Risk Appetite—and if a control fails ToE testing, Residual Risk immediately snaps back toward Inherent Risk."',
    aliases: ['Inherent Risk', 'Residual Risk'],
  },
  {
    key: 'kri',
    term: 'Key Risk Indicator (KRI)',
    acronym: 'KRI',
    category: 'Risk & Metrics',
    plainEnglish:
      'A forward-looking metric that acts as an early-warning radar signaling when risk exposure is rising toward or breaching Risk Appetite thresholds.',
    corporateExample:
      'Percentage of internet-facing High-Risk assets unpatched beyond 14 days, or count of Critical Audit Issues aged past 90 days.',
    avpInterviewUsage:
      '"Closed-ticket counts are backward-looking activity metrics; I brief the Risk Committee using forward-looking KRIs tied directly to Red/Amber/Green appetite triggers."',
    aliases: ['KRI', 'KRIs'],
  },
  {
    key: 'kci',
    term: 'Key Control Indicator (KCI)',
    acronym: 'KCI',
    category: 'Risk & Metrics',
    plainEnglish:
      'An operational metric measuring whether a specific control is functioning as intended—alerting GRC to control degradation before an actual risk incident occurs.',
    corporateExample:
      'Control Effectiveness Rate (% of tested controls passing both ToD and ToE) or % of quarterly User Access Reviews completed on time.',
    avpInterviewUsage:
      '"I pair KCIs with KRIs so leadership sees both control health and risk trajectory—when a KCI dips into Amber, we intervene before the corresponding KRI breaches Red."',
    aliases: ['KCI', 'KCIs'],
  },
  {
    key: 'risk_aggregation',
    term: 'Risk Aggregation',
    category: 'Risk & Metrics',
    plainEnglish:
      'Rolling up individual control failures, exceptions, and vendor vulnerabilities across entities or business units to reveal systemic or concentration risk at the enterprise level.',
    corporateExample:
      'Five separate "Medium" IAM exceptions across five subsidiaries aggregate into a single "High" Enterprise Identity Risk theme for the Board.',
    avpInterviewUsage:
      '"Siloed risk registers hide systemic exposure. I design entity hierarchies in IRM platforms to perform Risk Aggregation by asset tier, process, and third-party concentration."',
  },
  {
    key: 'fair_ale',
    term: 'FAIR / ALE (Risk Quantification)',
    acronym: 'FAIR / ALE',
    category: 'Risk & Metrics',
    plainEnglish:
      'Factor Analysis of Information Risk (FAIR) translates qualitative "High/Medium/Low" heatmaps into financial exposure, such as Annualized Loss Expectancy (ALE = Loss Event Frequency × Loss Magnitude).',
    corporateExample:
      'Demonstrating that a $1.2M automation tool reduces probable ransomware ALE from $6.8M to $1.9M gives the CFO a clear ROI rather than vague fear-based appeals.',
    avpInterviewUsage:
      '"When requesting GRC budget from a CFO, I supplement qualitative heatmaps with FAIR-based ALE ranges to express control investments in dollars of risk reduction."',
    aliases: ['FAIR', 'ALE'],
  },

  // CONTROLS & ASSURANCE
  {
    key: 'tod_toe',
    term: 'ToD vs. ToE (Design vs. Operating Effectiveness)',
    acronym: 'ToD / ToE',
    category: 'Controls & Assurance',
    plainEnglish:
      'Test of Design (ToD) asks: "If performed as documented, would this control actually mitigate the risk?" Test of Operating Effectiveness (ToE) asks: "Did the control consistently operate over the audit period?"',
    corporateExample:
      'A change-management workflow requiring peer approval passes ToD, but fails ToE if sample testing reveals 4 of 25 production releases bypassed peer review.',
    avpInterviewUsage:
      '"I sequence assurance rigorously: never waste audit hours running ToE sampling on a control that has already failed ToD—fix the design architecture first."',
    aliases: ['ToD', 'ToE', 'ToD vs. ToE'],
  },
  {
    key: 'ccm',
    term: 'Continuous Control Monitoring (CCM)',
    acronym: 'CCM',
    category: 'Controls & Assurance',
    plainEnglish:
      'Automated, near-real-time telemetry pulled directly from IT/cloud systems (AWS, Okta, Jira, CrowdStrike) to test 100% of a control population continuously instead of annual manual sampling.',
    corporateExample:
      'Streaming Okta MFA policy APIs into ServiceNow IRM daily so any admin account without hardware MFA auto-generates an Issue within 24 hours.',
    avpInterviewUsage:
      '"Transitioning Tier 1 ITGCs from point-in-time screenshots to API-driven CCM eliminates audit fatigue while shifting assurance from 10% sampling to 100% population coverage."',
    aliases: ['CCM'],
  },
  {
    key: 'compensating_control',
    term: 'Compensating Control',
    category: 'Controls & Assurance',
    plainEnglish:
      'An alternate safeguard implemented when a primary control cannot be met due to technical or business constraints, designed to reduce residual risk to an equivalent acceptable level.',
    corporateExample:
      'When a legacy core banking tool lacks native Segregation of Duties, a daily automated reconciliation log reviewed by an independent manager serves as a Compensating Control.',
    avpInterviewUsage:
      '"Compensating Controls must be independently validated for operating effectiveness—a documented intention is not a control, and detective workarounds carry higher failure rates than preventive controls."',
    aliases: ['Compensating Controls'],
  },
  {
    key: 'authority_documents',
    term: 'Authority Documents',
    category: 'Controls & Assurance',
    plainEnglish:
      'External laws, regulations, and industry standards (e.g., SOX 404, PCI-DSS, SOC 2, ISO 27001, DORA, NIST 800-53) parsed into citations and mapped to a unified internal Control Framework.',
    corporateExample:
      'Mapping 400 overlapping citations across SOC 2, ISO 27001, and DORA into a single Rationalized Common Control Framework ("test once, comply many").',
    avpInterviewUsage:
      '"I ingest Authority Documents into a harmonized Common Control Framework so 1LoD engineers satisfy four overlapping audits with one unified evidence collection cycle."',
  },
  {
    key: 'control_rationalization',
    term: 'Control Rationalization',
    category: 'Controls & Assurance',
    plainEnglish:
      'Eliminating redundant, low-value, or overlapping controls across multiple compliance frameworks to focus testing effort on key controls that actually reduce material risk.',
    corporateExample:
      'Consolidating 18 redundant quarterly access reviews across SOX, PCI, and SOC 2 into 6 standardized enterprise IAM controls, cutting 1LoD evidence burden by 45%.',
    avpInterviewUsage:
      '"Control Rationalization is my fastest lever for proving GRC is a business enabler—removing redundant controls improves both engineering velocity and assurance quality."',
  },

  // AUDIT & REMEDIATION
  {
    key: 'capa',
    term: 'CAPA (Corrective and Preventive Action)',
    acronym: 'CAPA',
    category: 'Audit & Remediation',
    plainEnglish:
      'A structured remediation approach that both fixes the immediate symptom (Corrective) and eliminates the underlying root cause so the failure cannot recur (Preventive).',
    corporateExample:
      'Corrective: revoke 12 terminated employees’ orphaned tokens. Preventive: integrate Workday termination webhooks with Okta for automated 1-hour deprovisioning.',
    avpInterviewUsage:
      '"I reject Band-Aid ticket closures—every High-rated audit issue requires a root-cause CAPA addressing the systemic breakdown, not just cleaning up the sampled exceptions."',
    aliases: ['CAPA'],
  },
  {
    key: 'issue_aging',
    term: 'Issue Aging',
    category: 'Audit & Remediation',
    plainEnglish:
      'The elapsed duration (typically tracked in 30/60/90+ day buckets) an identified risk issue or audit finding remains open past discovery or its committed remediation SLA.',
    corporateExample:
      'An Audit Issue aged 104 days without closure triggers automatic Red KRI escalation to the Executive Risk Committee and impacts the Business Unit Head’s scorecard.',
    avpInterviewUsage:
      '"Issue Aging is a direct proxy for organizational risk culture. I enforce strict extension governance—no target date can be pushed back without 2LoD challenge and documented executive sign-off."',
  },
  {
    key: 'map',
    term: 'Management Action Plan (MAP)',
    acronym: 'MAP',
    category: 'Audit & Remediation',
    plainEnglish:
      'The formal, milestone-driven commitment submitted by 1LoD management detailing exactly how, by whom, and by what target date an audit finding or control deficiency will be remediated.',
    corporateExample:
      'A 60-day MAP with three verifiable milestones: automated IAM workflow build (Day 20), parallel UAT run (Day 40), and 30-day clean operating evidence for 3LoD re-testing (Day 60).',
    avpInterviewUsage:
      '"A credible Management Action Plan has three non-negotiables: a single Accountable owner, root-cause milestones—not just an end date—and defined closure evidence agreed with 3LoD upfront."',
    aliases: ['MAP'],
  },
  {
    key: 'material_weakness',
    term: 'Material Weakness',
    category: 'Audit & Remediation',
    plainEnglish:
      'The most severe internal control deficiency classification (under SOX/PCAOB): a deficiency, or combination of deficiencies, creating a reasonable possibility that a material financial misstatement will not be prevented or detected timely.',
    corporateExample:
      'Widespread Segregation of Duties failures in the Core Banking Ledger combined with ineffective quarterly access reviews could aggregate into a Material Weakness requiring public disclosure.',
    avpInterviewUsage:
      '"When a SOX ITGC fails late in Q4, I immediately run a Deficiency Aggregation analysis and validate independent Compensating Controls to determine whether exposure stays a Significant Deficiency or escalates to a Material Weakness."',
  },
  {
    key: 'repeat_finding',
    term: 'Repeat Finding',
    category: 'Audit & Remediation',
    plainEnglish:
      'An audit deficiency that recurs in a subsequent testing cycle after previously being marked "closed"—signaling superficial root-cause remediation or broken control sustainability.',
    corporateExample:
      'Terminated contractor access was flagged in FY2025, patched manually, and resurfaced in FY2026 because the HR-to-IAM feed never covered third-party contractors.',
    avpInterviewUsage:
      '"Audit Committees view Repeat Findings far more harshly than first-time issues because they signal broken governance discipline. My rule is mandatory 3LoD sustainability validation 60 days post-closure."',
  },
];

export const GLOSSARY_BY_KEY: Record<string, GlossaryTerm> = GLOSSARY_TERMS.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<string, GlossaryTerm>
);
