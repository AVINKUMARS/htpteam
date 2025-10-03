import { useState } from 'react';
import { Business, KPISnapshot, TeamMember, OrgNode } from '../types';
import { BarChart3, Users, Settings, FileText, TrendingUp, TrendingDown } from 'lucide-react';
import KPICards from './KPICards';
import OrgChart from './OrgChart';
import Charts from './Charts';
import TeamTables from './TeamTables';
import ProcessPanel from './ProcessPanel';
import TeamComparison from './TeamComparison';

interface DashboardProps {
  business: Business;
  kpis: KPISnapshot;
  team: TeamMember[];
  orgChart: OrgNode;
  onEditBusiness: () => void;
}

type View = 'dashboard' | 'analytics' | 'teams' | 'reports' | 'settings';

export default function Dashboard({ business, kpis, team, orgChart, onEditBusiness }: DashboardProps) {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const menuItems = [
    { id: 'dashboard' as View, icon: BarChart3, label: 'Dashboard' },
    { id: 'analytics' as View, icon: TrendingUp, label: 'Analytics' },
    { id: 'teams' as View, icon: Users, label: 'Teams' },
    { id: 'reports' as View, icon: FileText, label: 'Reports' },
    { id: 'settings' as View, icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex">
      <aside className="w-20 bg-slate-950/90 backdrop-blur-sm border-r border-slate-800/50 flex flex-col items-center py-6 space-y-8">
        <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/30">
          <BarChart3 className="w-6 h-6 text-white" />
        </div>

        <nav className="flex-1 flex flex-col items-center space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-400 shadow-lg shadow-blue-500/20'
                    : 'text-slate-500 hover:text-blue-300 hover:bg-slate-800/50'
                }`}
                title={item.label}
              >
                <Icon className="w-6 h-6" />
              </button>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 overflow-auto">
        <header className="bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50 px-8 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent">HYPERTEAM DIAGNOSTICS</h1>
              <p className="text-xs text-slate-500 mt-1">Performance Analysis Platform</p>
            </div>
            <button
              onClick={onEditBusiness}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg transition-all text-sm shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40"
            >
              Edit Inputs
            </button>
          </div>
        </header>

        <main className="p-8">
          {activeView === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-cyan-900/40 to-teal-900/40 backdrop-blur-sm border border-cyan-700/50 rounded-xl p-6 relative overflow-hidden group hover:shadow-lg hover:shadow-cyan-500/30 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-cyan-300 text-sm font-medium">Monthly Turnover</span>
                      <TrendingUp className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                      ₹{business.turnoverMonthly.toLocaleString('en-IN')}
                    </div>
                    <div className="text-xs text-cyan-300/70">Revenue per month</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-teal-900/40 to-emerald-900/40 backdrop-blur-sm border border-teal-700/50 rounded-xl p-6 relative overflow-hidden group hover:shadow-lg hover:shadow-teal-500/30 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-teal-300 text-sm font-medium">Current Employees</span>
                      <Users className="w-5 h-5 text-teal-400" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {kpis.employeesCurrent}
                    </div>
                    <div className="text-xs text-teal-300/70">Active team members</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-900/40 to-amber-900/40 backdrop-blur-sm border border-orange-700/50 rounded-xl p-6 relative overflow-hidden group hover:shadow-lg hover:shadow-orange-500/30 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-orange-300 text-sm font-medium">Recommended Employees</span>
                      <TrendingUp className="w-5 h-5 text-orange-400" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {kpis.employeesNeeded}
                    </div>
                    <div className="text-xs text-orange-300/70">Recommended size</div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-rose-900/40 to-pink-900/40 backdrop-blur-sm border border-rose-700/50 rounded-xl p-6 relative overflow-hidden group hover:shadow-lg hover:shadow-rose-500/30 transition-all">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-rose-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-rose-300 text-sm font-medium">Burnout Score</span>
                      <TrendingDown className={`w-5 h-5 ${kpis.burnoutScore > 70 ? 'text-red-400' : kpis.burnoutScore > 40 ? 'text-amber-400' : 'text-emerald-400'}`} />
                    </div>
                    <div className={`text-3xl font-bold mb-1 ${
                      kpis.burnoutScore > 70 ? 'text-red-400' :
                      kpis.burnoutScore > 40 ? 'text-amber-400' :
                      'text-emerald-400'
                    }`}>
                      {kpis.burnoutScore.toFixed(0)}%
                    </div>
                    <div className="text-xs text-rose-300/70">
                      {kpis.burnoutScore > 70 ? 'High risk' : kpis.burnoutScore > 40 ? 'Moderate' : 'Healthy'}
                    </div>
                  </div>
                </div>
              </div>

              <TeamComparison team={team} ownerName={business.ownerName} />
            </div>
          )}

          {activeView === 'analytics' && (
            <div className="text-center py-20">
              <TrendingUp className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Analytics view coming soon</p>
            </div>
          )}

          {activeView === 'teams' && (
            <div className="text-center py-20">
              <Users className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Teams view coming soon</p>
            </div>
          )}

          {activeView === 'reports' && (
            <div className="text-center py-20">
              <FileText className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Reports view coming soon</p>
            </div>
          )}

          {activeView === 'settings' && (
            <div className="text-center py-20">
              <Settings className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400">Settings view coming soon</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
