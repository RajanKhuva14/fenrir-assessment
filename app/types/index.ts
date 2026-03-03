export type Theme = "dark" | "light";
export type ScanStatus = "Completed" | "Scheduled" | "Failed" | "In Progress";
export type ScanType = "Greybox" | "Blackbox";
export type Severity = "Critical" | "High" | "Medium" | "Low";

export interface VulnerabilityCount {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface ScanEntry {
  id: string;
  name: string;
  type: ScanType;
  status: ScanStatus;
  progress: number;
  vulnerabilities: VulnerabilityCount;
  lastScan: string;
}

export interface SeverityStat {
  severity: Severity;
  count: number;
  change: number;
  trend: "up" | "down";
}

export interface LogSegment {
  text: string;
  type: "normal" | "url" | "header" | "path" | "keyword" | "bold" | "comment";
}

export interface LogEntry {
  timestamp: string;
  segments: LogSegment[];
}

export interface Finding {
  id: string;
  severity: Severity;
  timestamp: string;
  title: string;
  endpoint: string;
  description: string;
}

export interface ScanDetailData {
  id: string;
  scanType: string;
  targets: string;
  startedAt: string;
  credentials: string;
  files: string;
  checklists: string;
  progress: number;
  activeStep: number;
  steps: string[];
  activityLogs: LogEntry[];
  verificationLogs: LogEntry[];
  findings: Finding[];
  subAgents: number;
  parallelExecutions: number;
  operations: number;
  severityCounts: VulnerabilityCount;
}

export interface OrgStats {
  org: string;
  owner: string;
  totalScans: number;
  scheduled: number;
  rescans: number;
  failedScans: number;
  lastUpdated: string;
}