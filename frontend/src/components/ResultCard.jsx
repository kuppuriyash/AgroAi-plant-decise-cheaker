import React from 'react';
import { AlertTriangle, ShieldCheck, Thermometer, Droplet, CheckCircle } from 'lucide-react';

const ResultCard = ({ data }) => {
  const isHealthy = data.disease.toLowerCase() === 'healthy';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 animate-in slide-in-from-bottom-4 duration-500 fade-in h-full flex flex-col">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Diagnosis Result</h3>
          <h2 className="text-2xl font-bold text-slate-800">{data.disease}</h2>
        </div>
        <div className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-medium text-sm ${
          isHealthy ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-600'
        }`}>
          {isHealthy ? <ShieldCheck size={16} /> : <AlertTriangle size={16} />}
          <span>{data.confidence}% Confidence</span>
        </div>
      </div>

      <div className="space-y-4 flex-1">
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
          <div className="flex items-center gap-2 text-slate-800 font-semibold mb-2">
            <Thermometer size={18} className="text-blue-500" />
            <h4>Treatment Plan</h4>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">
            {data.treatment}
          </p>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
          <div className="flex items-center gap-2 text-slate-800 font-semibold mb-2">
            <Droplet size={18} className="text-cyan-500" />
            <h4>Precautions & Care Instructions</h4>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">
            {data.basic_care}
          </p>
        </div>

        {isHealthy && (
          <div className="flex items-center gap-3 p-4 bg-nature-50 rounded-xl text-nature-700 border border-nature-100 mt-6">
            <CheckCircle className="text-nature-500 flex-shrink-0" size={24} />
            <p className="text-sm font-medium leading-snug">Your plant is currently in great shape! Keep up the good work.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultCard;
