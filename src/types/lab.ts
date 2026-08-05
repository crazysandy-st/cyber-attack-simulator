export interface LabInfo {
  id: string;
  slug: string;
  title: string;
  category: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  estimatedMinutes: number;
  xpReward: number;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  completed?: boolean;
}

export interface SqlLabState {
  userInput: string;
  isVulnerableQuery: boolean;
  queryOutput: string;
  dbResult: Array<Record<string, any>> | null;
  logs: string[];
  step: 'INPUT' | 'QUERY_CONSTRUCTION' | 'EXECUTION' | 'RESULT';
}

export interface XssLabState {
  commentInput: string;
  renderedHtml: string;
  sanitizedHtml: string;
  mode: 'UNSAFE' | 'SAFE';
  scriptTriggered: boolean;
}

export interface PasswordLabState {
  passwordInput: string;
  score: number; // 0-4
  label: 'Very Weak' | 'Weak' | 'Medium' | 'Strong' | 'Very Strong';
  entropyBits: number;
  crackTimeEstimate: string;
  checks: {
    length: boolean;
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    symbols: boolean;
    noCommonPattern: boolean;
  };
}

export interface NetworkPacket {
  id: string;
  source: string;
  destination: string;
  protocol: 'TCP' | 'UDP' | 'HTTP' | 'HTTPS' | 'DNS' | 'ICMP';
  port: number;
  sizeBytes: number;
  payload: string;
  encrypted: boolean;
  status: 'SAFE' | 'INTERCEPTED' | 'MALICIOUS' | 'BLOCKED';
  timestamp: string;
}
