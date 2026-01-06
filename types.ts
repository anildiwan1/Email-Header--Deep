
export interface EmailHeaderAnalysis {
  basicInfo: {
    subject: string;
    from: string;
    to: string;
    date: string;
    messageId: string;
    replyTo: string;
    returnPath: string;
    envelopeSender: string;
    actualSender: string;
  };
  authentication: {
    spf: { status: 'PASS' | 'FAIL' | 'NONE' | 'SOFTFAIL' | 'NEUTRAL'; domain: string; reason: string };
    dkim: { status: 'PASS' | 'FAIL' | 'NONE'; domain: string; reason: string };
    dmarc: { status: 'PASS' | 'FAIL' | 'NONE'; domain: string; reason: string };
  };
  security: {
    scl: number; // Spam Confidence Level
    sfv: string; // Spam Filtering Verdict
    ipv: string; // IP Filter Verdict
    connectingIp: string;
    helo: string;
    country: string;
    region: string;
  };
  hops: EmailHop[];
  socRecommendation: {
    verdict: 'MALICIOUS' | 'SUSPICIOUS' | 'CLEAN';
    summary: string;
    reasoning: string[];
    actions: string[];
  };
  rawUnknownFields: Record<string, string>;
}

export interface EmailHop {
  hop: number;
  from: string;
  by: string;
  with: string;
  time: string;
  delay: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
