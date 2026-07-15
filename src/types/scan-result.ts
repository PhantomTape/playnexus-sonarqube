export interface SonarQubeResult {
  id: string;
  projectKey: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  issues: SonarQubeIssue[];
  metrics: ProjectMetrics;
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface SonarQubeIssue {
  id: string;
  rule: string;
  severity: 'blocker' | 'critical' | 'major' | 'minor' | 'info';
  type: 'bug' | 'vulnerability' | 'code_smell';
  message: string;
  file: string;
  line: number;
  component?: string;
  effort?: string;
  debt?: string;
  timestamp: Date;
}

export interface ProjectMetrics {
  lines: number;
  files: number;
  bugs: number;
  vulnerabilities: number;
  codeSmells: number;
  coverage?: number;
  duplications?: number;
  technicalDebt?: string;
}

export interface SonarQubeOptions {
  projectKey: string;
  projectName?: string;
  sources?: string;
  exclusions?: string[];
  serverUrl?: string;
  token?: string;
  verbose?: boolean;
}

