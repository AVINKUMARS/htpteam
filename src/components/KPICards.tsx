import { Business, KPISnapshot } from '../types';
import { TrendingUp, Users, ArrowRight, AlertTriangle, Flame, Activity } from 'lucide-react';

interface KPICardsProps {
  business: Business;
  kpis: KPISnapshot;
}

export default function KPICards({ business, kpis }: KPICardsProps) {
  const formatCurrency = (value: number) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)} L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(1)} K`;
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const getBurnoutTheme = (score: number) => {
    if (score >= 70) {
      return {
        bgGradient: 'from-red-950/90 via-red-900/60 to-orange-950/90',
        borderColor: 'border-red-500/50',
        textColor: 'text-red-400',
        iconColor: 'text-red-400',
        glowColor: 'shadow-red-500/50',
        pulseColor: 'bg-red-500/20',
        label: 'CRITICAL RISK',
        animate: 'animate-pulse'
      };
    }
    if (score >= 50) {
      return {
        bgGradient: 'from-orange-950/70 via-amber-900/50 to-yellow-950/70',
        borderColor: 'border-orange-500/40',
        textColor: 'text-orange-400',
        iconColor: 'text-orange-400',
        glowColor: 'shadow-orange-500/30',
        pulseColor: 'bg-orange-500/20',
        label: 'MODERATE RISK',
        animate: ''
      };
    }
    return {
      bgGradient: 'from-emerald-950/50 via-green-900/30 to-teal-950/50',
      borderColor: 'border-emerald-500/30',
      textColor: 'text-emerald-400',
      iconColor: 'text-emerald-400',
      glowColor: 'shadow-emerald-500/20',
      pulseColor: 'bg-emerald-500/20',
      label: 'HEALTHY',
      animate: ''
    };
  };

  const gap = kpis.employeesCurrent - kpis.employeesNeeded;
  const theme = getBurnoutTheme(kpis.burnoutScore);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="group bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-blue-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Monthly Turnover</p>
            <p className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">{formatCurrency(kpis.turnover)}</p>
          </div>
          <div className="p-3 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-all">
            <TrendingUp className="w-5 h-5 text-blue-400" />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-3 border-t border-slate-700/50">
          <Activity className="w-3 h-3 text-emerald-400" />
          <span className="text-xs text-emerald-400">Profit: {formatCurrency(Math.max(0, kpis.profit))}</span>
        </div>
      </div>

      <div className="group bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Current Team Size</p>
            <p className="text-3xl font-bold text-white group-hover:text-indigo-400 transition-colors">{kpis.employeesCurrent}</p>
          </div>
          <div className="p-3 bg-indigo-500/10 rounded-xl group-hover:bg-indigo-500/20 transition-all">
            <Users className="w-5 h-5 text-indigo-400" />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-3 border-t border-slate-700/50">
          <ArrowRight className="w-3 h-3 text-blue-400" />
          <span className="text-xs text-slate-400">
            Target: <span className="text-blue-400 font-semibold">{kpis.employeesNeeded}</span>
          </span>
        </div>
      </div>

      <div className={`relative group bg-gradient-to-br ${gap < 0 ? 'from-amber-950/70 to-orange-950/50' : gap > 0 ? 'from-indigo-950/50 to-blue-950/40' : 'from-emerald-950/50 to-teal-950/40'} backdrop-blur-sm border ${gap < 0 ? 'border-amber-500/40' : gap > 0 ? 'border-indigo-500/30' : 'border-emerald-500/30'} rounded-xl p-6 transition-all duration-300 hover:shadow-lg ${gap < 0 ? 'hover:shadow-amber-500/20' : gap > 0 ? 'hover:shadow-indigo-500/10' : 'hover:shadow-emerald-500/10'}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Gap Analysis</p>
            <p className={`text-4xl font-bold ${gap < 0 ? 'text-amber-400' : gap > 0 ? 'text-indigo-400' : 'text-emerald-400'}`}>
              {gap > 0 ? '+' : ''}{gap}
            </p>
          </div>
          <div className={`p-3 ${gap < 0 ? 'bg-amber-500/20' : gap > 0 ? 'bg-indigo-500/20' : 'bg-emerald-500/20'} rounded-xl`}>
            <AlertTriangle className={`w-5 h-5 ${gap < 0 ? 'text-amber-400' : gap > 0 ? 'text-indigo-400' : 'text-emerald-400'}`} />
          </div>
        </div>
        <div className="pt-3 border-t border-slate-700/50">
          <p className={`text-xs font-semibold uppercase tracking-wide ${gap < 0 ? 'text-amber-400' : gap > 0 ? 'text-indigo-400' : 'text-emerald-400'}`}>
            {gap < 0 ? '⚠ UNDERSTAFFED' : gap > 0 ? '✓ OVERSTAFFED' : '✓ OPTIMAL'}
          </p>
        </div>
      </div>

      <div className={`relative overflow-hidden ${theme.animate} bg-gradient-to-br ${theme.bgGradient} backdrop-blur-sm border-2 ${theme.borderColor} rounded-xl p-6 transition-all duration-300 shadow-xl ${theme.glowColor}`}>
        {kpis.burnoutScore >= 70 && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-red-500/10 via-transparent to-orange-500/10"></div>
        )}

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Flame className={`w-5 h-5 ${theme.iconColor} ${kpis.burnoutScore >= 70 ? 'animate-bounce' : ''}`} />
                <p className={`${theme.textColor} text-xs uppercase tracking-wider font-bold`}>Burnout Risk</p>
              </div>
              <div className="flex items-baseline gap-2">
                <p className={`text-5xl font-black ${theme.textColor}`}>
                  {Math.round(kpis.burnoutScore)}
                </p>
                <span className="text-slate-400 text-sm font-medium">/100</span>
              </div>
            </div>
            <div className={`p-3 ${theme.pulseColor} rounded-xl ${kpis.burnoutScore >= 70 ? 'animate-pulse' : ''}`}>
              <AlertTriangle className={`w-6 h-6 ${theme.iconColor}`} />
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t border-slate-700/50">
            <div className="flex items-center justify-between">
              <p className={`text-xs font-bold uppercase tracking-wider ${theme.textColor}`}>
                {theme.label}
              </p>
              <div className={`px-3 py-1 ${theme.pulseColor} rounded-full`}>
                <p className={`text-xs font-bold ${theme.textColor}`}>Stage {kpis.stage}</p>
              </div>
            </div>

            {kpis.nonCompatibilityCount > 0 && (
              <div className={`flex items-center gap-2 p-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg ${kpis.burnoutScore >= 70 ? 'animate-pulse' : ''}`}>
                <AlertTriangle className="w-3 h-3 text-yellow-400" />
                <span className="text-xs text-yellow-400 font-medium">
                  {kpis.nonCompatibilityCount} Role Mismatches
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
