
import React, { useState } from 'react';
import { AnalysisStatus, EmailHeaderAnalysis } from './types';
import { analyzeEmailHeader } from './services/geminiService';
import AnalysisView from './components/AnalysisView';
// Fixed: Added missing 'Activity' icon to the lucide-react import list
import { Shield, Search, Terminal, AlertCircle, Info, FileText, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [headerInput, setHeaderInput] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [analysisData, setAnalysisData] = useState<EmailHeaderAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!headerInput.trim()) return;
    
    setStatus(AnalysisStatus.LOADING);
    setError(null);
    
    try {
      const result = await analyzeEmailHeader(headerInput);
      setAnalysisData(result);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err) {
      setError('Failed to analyze header. Ensure the format is valid or try again.');
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(AnalysisStatus.IDLE);
    setAnalysisData(null);
    setHeaderInput('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-grid selection:bg-blue-500/30">
      {/* Navigation Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">SENTINEL</h1>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Email Forensic Suite</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <nav className="flex gap-4">
              <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition">Analyzer</a>
              <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition">Guides</a>
              <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition">API Docs</a>
            </nav>
            <div className="h-6 w-px bg-slate-800" />
            <button className="text-slate-400 hover:text-white transition">
              <Terminal className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {status === AnalysisStatus.IDLE || status === AnalysisStatus.LOADING || status === AnalysisStatus.ERROR ? (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-extrabold text-white mb-4 tracking-tight">
                Inspect Headers. Detect Spoofing.
              </h2>
              <p className="text-slate-400 text-lg">
                Enter raw email headers to extract metadata, analyze delivery hops, 
                and get SOC recommendations powered by Gemini.
              </p>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-slate-800 border border-slate-700 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3 px-2">
                  <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
                    <FileText className="w-4 h-4" />
                    Raw Header Input
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setHeaderInput('')}
                      className="text-xs text-slate-500 hover:text-slate-300 transition"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <textarea
                  value={headerInput}
                  onChange={(e) => setHeaderInput(e.target.value)}
                  placeholder="Paste your RFC 5322 email headers here..."
                  className="w-full h-80 bg-slate-900/50 border border-slate-700 rounded-xl p-6 text-slate-300 font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none placeholder:text-slate-600"
                />
                
                <div className="mt-6 flex flex-col sm:flex-row items-center gap-4">
                  <button
                    onClick={handleAnalyze}
                    disabled={status === AnalysisStatus.LOADING || !headerInput.trim()}
                    className={`w-full sm:w-auto px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
                      status === AnalysisStatus.LOADING || !headerInput.trim()
                        ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                    }`}
                  >
                    {status === AnalysisStatus.LOADING ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Analyzing with AI...
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" />
                        Analyze Headers
                      </>
                    )}
                  </button>
                  <p className="text-xs text-slate-500 max-w-sm">
                    Processing involves analyzing IP reputation, authentication validity (SPF/DKIM/DMARC), 
                    and identifying potential BEC (Business Email Compromise) indicators.
                  </p>
                </div>
              </div>
            </div>

            {error && (
              <div className="mt-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3 text-rose-400">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Quick Tips */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <TipCard 
                icon={<Shield className="text-emerald-400" />}
                title="Auth Analysis"
                desc="Automatic validation of SPF alignments and DKIM signatures for domain integrity."
              />
              <TipCard 
                icon={<Activity className="text-purple-400" />}
                title="Routing Visualization"
                desc="Map out the mail server chain to identify suspicious proxies or transit delays."
              />
              <TipCard 
                icon={<Terminal className="text-blue-400" />}
                title="SOC Ready"
                desc="Generate actionable recommendations for incident response and threat hunting."
              />
            </div>
          </div>
        ) : (
          analysisData && <AnalysisView data={analysisData} onReset={handleReset} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© 2024 Sentinel Forensics. AI-Enhanced Security Analysis.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition">Terms of Service</a>
            <a href="#" className="text-slate-500 hover:text-slate-300 text-sm transition">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const TipCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="p-5 bg-slate-800/40 border border-slate-700/50 rounded-2xl flex flex-col gap-3">
    <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
      {icon}
    </div>
    <h4 className="font-bold text-white">{title}</h4>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

export default App;
