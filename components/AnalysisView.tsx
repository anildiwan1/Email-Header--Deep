
import React from 'react';
import { EmailHeaderAnalysis } from '../types';
import { getStatusColor, getVerdictIcon } from '../utils/formatters';
import { 
  ShieldCheck, 
  Activity, 
  MapPin, 
  AlertTriangle, 
  Terminal, 
  Mail, 
  Clock, 
  Server,
  Fingerprint,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';

interface AnalysisViewProps {
  data: EmailHeaderAnalysis;
  onReset: () => void;
}

const AnalysisView: React.FC<AnalysisViewProps> = ({ data, onReset }) => {
  const { basicInfo, authentication, security, hops, socRecommendation } = data;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Top Banner - Verdict */}
      <div className={`p-6 rounded-2xl flex items-center justify-between border ${getStatusColor(socRecommendation.verdict)}`}>
        <div className="flex items-center gap-4">
          <span className="text-4xl">{getVerdictIcon(socRecommendation.verdict)}</span>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              {socRecommendation.verdict} VERDICT
            </h2>
            <p className="opacity-90">{socRecommendation.summary}</p>
          </div>
        </div>
        <button 
          onClick={onReset}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition text-sm font-medium backdrop-blur-sm"
        >
          Analyze Another
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Basic Info & Sender Details */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-400" />
              General Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoItem label="Subject" value={basicInfo.subject} />
              <InfoItem label="Date" value={basicInfo.date} />
              <InfoItem label="From" value={basicInfo.from} mono />
              <InfoItem label="To" value={basicInfo.to} mono />
              <InfoItem label="Actual Sender" value={basicInfo.actualSender} mono />
              <InfoItem label="Reply-To" value={basicInfo.replyTo} mono />
              <InfoItem label="Return-Path" value={basicInfo.returnPath} mono />
              <InfoItem label="Message-ID" value={basicInfo.messageId} mono truncate />
            </div>
          </section>

          {/* Authentication Protocols */}
          <section className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Authentication Results
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <AuthCard type="SPF" auth={authentication.spf} />
              <AuthCard type="DKIM" auth={authentication.dkim} />
              <AuthCard type="DMARC" auth={authentication.dmarc} />
            </div>
          </section>

          {/* Hops Visualization */}
          <section className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              Email Hops (Delivery Chain)
            </h3>
            <div className="relative border-l-2 border-slate-700 ml-4 space-y-8 pl-8">
              {hops.map((hop, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-slate-700 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">
                    {hop.hop}
                  </span>
                  <div className="bg-slate-900/40 p-3 rounded-lg border border-slate-700/50">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-sm font-medium text-slate-300">By: <span className="text-blue-300 font-mono">{hop.by}</span></p>
                      <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {hop.delay}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 grid grid-cols-2 gap-2">
                      <p>From: <span className="text-slate-400 font-mono">{hop.from}</span></p>
                      <p>Time: <span className="text-slate-400 font-mono">{hop.time}</span></p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Security & SOC Panel */}
        <div className="space-y-6">
          <section className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm sticky top-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              SOC Insights & Actions
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-700">
                <p className="text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">Risk Factors</p>
                <ul className="space-y-2">
                  {socRecommendation.reasoning.map((reason, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                <p className="text-xs uppercase tracking-widest text-blue-400 mb-2 font-bold">Recommended Actions</p>
                <ul className="space-y-2">
                  {socRecommendation.actions.map((action, i) => (
                    <li key={i} className="text-sm text-blue-100 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                      {action}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <MetricCard label="SCL Score" value={security.scl} sub={getSCLText(security.scl)} />
                <MetricCard label="Origin" value={security.country || 'Unknown'} sub={security.region} />
                <MetricCard label="IP Verdict" value={security.ipv || 'N/A'} />
                <MetricCard label="SF Verdict" value={security.sfv || 'N/A'} />
              </div>

              <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <Terminal className="w-4 h-4 text-slate-500" />
                  <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">Connecting Node</p>
                </div>
                <p className="text-sm font-mono text-emerald-400">{security.connectingIp}</p>
                <p className="text-xs text-slate-500 mt-1 font-mono">{security.helo}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

const InfoItem: React.FC<{ label: string, value: string, mono?: boolean, truncate?: boolean }> = ({ label, value, mono, truncate }) => (
  <div className="flex flex-col">
    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">{label}</span>
    <span className={`text-sm text-slate-200 ${mono ? 'font-mono' : ''} ${truncate ? 'truncate max-w-xs' : 'break-all'}`}>
      {value || 'N/A'}
    </span>
  </div>
);

const AuthCard: React.FC<{ type: string, auth: { status: string, domain: string, reason: string } }> = ({ type, auth }) => {
  const isPass = auth.status.toUpperCase() === 'PASS';
  return (
    <div className={`p-4 rounded-xl border ${getStatusColor(auth.status)}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold uppercase tracking-wider">{type}</span>
        {isPass ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
      </div>
      <p className="text-xl font-bold mb-1">{auth.status}</p>
      <div className="text-[10px] opacity-75 font-medium leading-tight">
        {auth.domain && <p>DOMAIN: {auth.domain}</p>}
        {auth.reason && <p className="mt-1 italic">{auth.reason}</p>}
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ label: string, value: any, sub?: string }> = ({ label, value, sub }) => (
  <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-700 flex flex-col justify-center">
    <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">{label}</span>
    <span className="text-sm font-semibold text-slate-200">{value}</span>
    {sub && <span className="text-[10px] text-slate-500 truncate">{sub}</span>}
  </div>
);

const getSCLText = (scl: number) => {
  if (scl <= 1) return 'Low Risk';
  if (scl <= 5) return 'Suspicious';
  return 'Likely Spam';
};

export default AnalysisView;
