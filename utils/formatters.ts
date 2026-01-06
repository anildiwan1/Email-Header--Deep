
export const getStatusColor = (status: string) => {
  switch (status?.toUpperCase()) {
    case 'PASS': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case 'FAIL': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    case 'MALICIOUS': return 'bg-rose-500 text-white';
    case 'SUSPICIOUS': return 'bg-amber-500 text-white';
    case 'CLEAN': return 'bg-emerald-500 text-white';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
};

export const getVerdictIcon = (verdict: string) => {
  switch (verdict) {
    case 'MALICIOUS': return '🚨';
    case 'SUSPICIOUS': return '⚠️';
    case 'CLEAN': return '✅';
    default: return '🔍';
  }
};
