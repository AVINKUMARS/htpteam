import { useState, useEffect } from 'react';
import { Industry, ProcessKey } from '../types';
import { PROCESSES, getMandatoryProcesses } from '../utils/industryMapping';

interface ProcessSelectionProps {
  industry: Industry;
  onSubmit: (selectedProcesses: ProcessKey[]) => void;
  onBack: () => void;
}

export default function ProcessSelection({ industry, onSubmit, onBack }: ProcessSelectionProps) {
  const mandatoryProcesses = getMandatoryProcesses(industry);
  const allProcesses = Object.keys(PROCESSES) as ProcessKey[];

  const [selected, setSelected] = useState<Set<ProcessKey>>(new Set(mandatoryProcesses));

  useEffect(() => {
    setSelected(new Set(mandatoryProcesses));
  }, [industry]);

  const toggleProcess = (processKey: ProcessKey) => {
    const newSelected = new Set(selected);
    if (newSelected.has(processKey)) {
      newSelected.delete(processKey);
    } else {
      newSelected.add(processKey);
    }
    setSelected(newSelected);
  };

  const handleSubmit = () => {
    onSubmit(Array.from(selected));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl p-8 animate-[fadeIn_0.5s_ease-in]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500 bg-clip-text text-transparent mb-2">Business Process Selection</h1>
          <p className="text-slate-400">Select processes applicable to your business</p>
          <p className="text-sm text-slate-500 mt-2">Industry: <span className="text-blue-400 font-medium">{industry}</span></p>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Select processes applicable to your business</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allProcesses.map((processKey) => {
                const process = PROCESSES[processKey];
                const isSelected = selected.has(processKey);
                const isMandatory = mandatoryProcesses.includes(processKey);
                return (
                  <button
                    key={processKey}
                    onClick={() => toggleProcess(processKey)}
                    className={`flex items-center gap-3 p-4 border rounded-lg transition-all ${
                      isSelected
                        ? 'bg-blue-900/20 border-blue-600/50 shadow-lg shadow-blue-500/10'
                        : 'bg-slate-800/30 border-slate-600 hover:border-blue-500/50'
                    }`}
                  >
                    <div className="flex-shrink-0">
                      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-blue-500 border-blue-500'
                          : 'border-slate-500'
                      }`}>
                        {isSelected && (
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-medium">{process.label}</p>
                      <p className="text-xs text-slate-400">{process.type}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={onBack}
            className="flex-1 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200"
          >
            Back
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-blue-500/50"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
