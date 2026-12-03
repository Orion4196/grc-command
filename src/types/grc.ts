export type AppTab = '3lod' | 'irm' | 'interview' | 'glossary';

export type IrmSubView = 'controls' | 'exceptions' | 'metrics';

export type DefenseLine = '1LoD' | '2LoD' | '3LoD';

export type RagStatus = 'green' | 'amber' | 'red';

export type GlossaryCategory =
  | 'Governance & Strategy'
  | 'Risk & Metrics'
  | 'Controls & Assurance'
  | 'Audit & Remediation';

export interface GlossaryTerm {
  key: string;
  term: string;
  acronym?: string;
  category: GlossaryCategory;
  plainEnglish: string;
  corporateExample: string;
  avpInterviewUsage: string;
  aliases?: string[];
}

export interface DefenseLineProfile {
  id: DefenseLine;
  title: string;
  subtitle: string;
  shortRole: string;
  reportingLine: string;
  mandate: string;
  coreResponsibilities: string[];
  deliverables: string[];
  boundaryWarning: string;
  exampleRoles: string[];
}

export interface OwnershipScenario {
  id: string;
  scenario: string;
  context: string;
  correctLine: DefenseLine;
  explanation: string;
  interviewTrap: string;
}

export type TestOutcome = 'Effective' | 'Needs Attention' | 'Deficient';

export interface ControlRecord {
  id: string;
  name: string;
  entity: string;
  entityTier: 'Tier 1 Critical' | 'Tier 2 Core';
  authorityDoc: string;
  owner: string;
  frequency: 'Continuous' | 'Daily' | 'Monthly' | 'Quarterly';
  tod: TestOutcome;
  toe: TestOutcome;
  lastTested: string;
  evidenceSummary: string;
}

export type ExceptionType = 'Policy Exception' | 'Audit Issue';

export type ExceptionSeverity = 'Critical' | 'High' | 'Medium';

export type ExceptionDecisionStatus =
  | 'Pending Review'
  | 'Time-Bound Approved'
  | 'Escalated to Risk Committee'
  | 'Rejected — CAPA Required';

export interface ExceptionIssueRecord {
  id: string;
  type: ExceptionType;
  title: string;
  entity: string;
  severity: ExceptionSeverity;
  owner: string;
  agingDays: number;
  expiryDate: string;
  isOverdue: boolean;
  isUnpatchedAssetRelated?: boolean;
  compensatingControl: string;
  businessJustification: string;
  status: ExceptionDecisionStatus;
  decisionNote?: string;
  decisionTimestamp?: string;
}

export interface GovernanceLogEntry {
  id: string;
  recordId: string;
  action: string;
  rationale: string;
  timestamp: string;
}

export type InterviewReadiness = 'Not Started' | 'Drafting' | 'Interview Ready';

export interface InterviewQuestion {
  id: string;
  number: number;
  competency: string;
  difficulty: 'AVP Core' | 'Executive Escalation' | 'Board Level';
  question: string;
  interviewerLens: string;
  framework: {
    governancePrinciple: string;
    keyJargonKeys: string[];
    starStructure: {
      framing: string;
      governanceAction: string;
      executiveTradeoff: string;
      measurableOutcome: string;
    };
    redFlags: string[];
  };
}

export interface InterviewUserDraft {
  answer: string;
  readiness: InterviewReadiness;
  frameworkRevealed: boolean;
}

export interface GrcAppState {
  activeTab: AppTab;
  irmSubView: IrmSubView;
  jargonTranslatorOn: boolean;
  sorterAnswers: Record<string, DefenseLine>;
  controls: ControlRecord[];
  exceptions: ExceptionIssueRecord[];
  unpatchedAssetPctBase: number;
  governanceLog: GovernanceLogEntry[];
  interviewDrafts: Record<string, InterviewUserDraft>;
}
